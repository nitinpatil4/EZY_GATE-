const mongoose = require("mongoose");
const Society = require("../../models/society.model");
const ResidentProfile = require("../../models/residentProfile.model");
const User = require("../../models/user.model");
const Wing = require("../../models/wing.model");
const Flat = require("../../models/flat.model");

// Helper function to validate join society input
const validateJoinSocietyInput = (req) => {
  const { societyName, flatNumber, wing } = req.body;

  if (!societyName || !flatNumber || !wing) {
    throw new Error("Society name, flat number, and wing are required.");
  }
};

// Helper function to check if resident already has a profile
const checkExistingResidentProfile = async (userId) => {
  const existingProfile = await ResidentProfile.findOne({
    resident: userId,
  });

  if (existingProfile) {
    throw new Error("You have already joined a society.");
  }
};

const getSocieties = async (req, res) => {
  try {
    const societies = await Society.find({});
    res.status(200).json({
      success: true,
      message: "Successfully fetched societies",
      societies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const joinSociety = async (req, res) => {
  const { societyName, flatNumber, wing, familyMembers } = req.body;

  try {
    // Validate input
    validateJoinSocietyInput(req);

    // Check if resident already has a profile
    await checkExistingResidentProfile(req.userId);

    // Find the society
    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({
        success: false,
        message: "Society not found",
      });
    }

    // Find the wing in the society
    const existingWing = await Wing.findOne({
      name: wing,
      society: society._id,
    });

    if (!existingWing) {
      return res.status(404).json({
        success: false,
        message: `Wing '${wing}' not found in society '${societyName}'`,
      });
    }

    // Find the flat in the wing
    const existingFlat = await Flat.findOne({
      flatNumber: flatNumber,
      wing: existingWing._id,
      society: society._id,
    });

    if (!existingFlat) {
      return res.status(404).json({
        success: false,
        message: `Flat ${flatNumber} not found in wing '${wing}'`,
      });
    }

    // Check if flat is already occupied
    const occupiedFlat = await ResidentProfile.findOne({
      society: society._id,
      flatNumber: flatNumber,
      wing: wing,
    });

    if (occupiedFlat) {
      return res.status(409).json({
        success: false,
        message: "This flat is already occupied by another resident",
      });
    }

    // Create resident profile
    const newResident = await ResidentProfile.create({
      resident: req.userId,
      society: society._id,
      flatNumber,
      wing,
      familyMembers: familyMembers || [],
    });

    // Update user with society reference
    await User.findByIdAndUpdate(
      req.userId,
      { $set: { society: society._id } },
      { new: true, runValidators: true }
    );

    res.status(201).json({
      success: true,
      message: "Successfully joined society",
      resident: newResident,
    });
  } catch (error) {
    console.error("Error joining society:", error);

    const statusCode =
      error.message.includes("already joined") ||
      error.message.includes("already occupied")
        ? 409
        : error.message.includes("not found")
        ? 404
        : error.message.includes("required")
        ? 400
        : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to join society",
      error: error.message,
    });
  }
};

const getWings = async (req, res) => {
  try {
    const { societyName } = req.body;
    if (!societyName) {
      return res.status(400).json({
        success: false,
        message: "Society name is required",
      });
    }

    // Find society by name
    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({
        success: false,
        message: "Society not found",
      });
    }

    // Fetch wings and flats in parallel
    const [wings, flats] = await Promise.all([
      Wing.find({ society: society._id, isActive: true }).lean(),
      Flat.find({ society: society._id, isActive: true }).lean(),
    ]);

    // Map wings with their flats
    const wingsWithFlats = wings.map((wing) => {
      const wingFlats = flats.filter(
        (flat) => flat.wing.toString() === wing._id.toString()
      );
      return {
        ...wing,
        flats: wingFlats,
      };
    });

    res.status(200).json({
      success: true,
      message: "Successfully fetched flats",
      society: {
        id: society._id,
        name: society.name,
      },
      wings: wingsWithFlats,
    });
  } catch (error) {
    console.error("Error fetching flats:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = { getSocieties, joinSociety, getWings };
