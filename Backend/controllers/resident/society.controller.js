const Society = require("../../models/society.model");
const ResidentProfile = require("../../models/residentProfile.model");
const Wing = require("../../models/wing.model");
const Flat = require("../../models/flat.model");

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
  const {
    societyName,
    flatNumber,
    wing,
    familyMembers,
    floorNumber,
    flatPosition,
    flatLabel,
    flatType,
    area,
    floors,
    flatsPerFloor,
  } = req.body;

  try {
    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res
        .status(404)
        .json({ success: false, message: "Society not found" });
    }

    const newResident = new ResidentProfile({
      resident: req.userId,
      society: society._id,
      flatNumber,
      wing,
      familyMembers,
    });

    await newResident.save();

    const newWing = await Wing.findOneAndUpdate(
      { name: wing, societyId: society._id },
      {
        name: wing,
        societyId: society._id,
        floors: floors,
        flatsPerFloor: flatsPerFloor,
      },
      { upsert: true, new: true }
    );

    const newFlat = await Flat.findOneAndUpdate(
      {
        flatNumber: flatNumber,
        wing: newWing.name,
        societyId: society._id,
      },
      {
        societyId: society._id,
        wing: newWing.name,
        floorNumber: floorNumber,
        flatNumber: flatNumber,
        flatPosition: flatPosition,
        flatLabel: flatLabel,
        flatType: flatType,
        area: area,
      },
      { upsert: true, new: true }
    );

    res.status(201).json({
      success: true,
      message: "Resident joined society successfully",
      resident: newResident,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to join society",
      error: error.message,
    });
  }
};

const getFlats = async (req, res) => {
  try {
    const { societyName } = req.body;
    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res
        .status(404)
        .json({ success: false, message: "Society not found" });
    }
    const wings = await Wing.find({ society: society._id }).populate("flats");
    res.status(200).json({
      success: true,
      message: "Successfully fetched flats",
      wings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = { getSocieties, joinSociety, getFlats };
