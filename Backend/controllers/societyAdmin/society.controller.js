const mongoose = require("mongoose");
const Society = require("../../models/society.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");
const User = require("../../models/user.model");
const Flat = require("../../models/flat.model");
const Wing = require("../../models/wing.model");

//Heper functions
// Validation helpers
const validateSocietyInput = (req) => {
  const { name, address, city, pincode, wings } = req.body;

  if (!name || !address || !city || !pincode) {
    throw new Error("All required fields must be provided.");
  }

  if (!wings || !Array.isArray(wings) || wings.length === 0) {
    throw new Error("Wings information is required.");
  }
};

const checkExistingProfile = async (userId) => {
  const existingProfile = await SocietyAdminProfile.findOne({
    societyAdmin: userId,
  });

  if (existingProfile) {
    throw new Error("A society admin profile for this user already exists.");
  }
};

// Wing and Flat generation helpers
const generateFlatLabel = (wingName, floor, position) => {
  return `${wingName}-${floor}${String(position).padStart(2, "0")}`;
};

const generateFlatsForWing = async (wing, societyId) => {
  const { name: wingName, flatTypeDefault } = wing;
  const floors = parseInt(wing.floors, 10);
  const flatsPerFloor = parseInt(wing.flatsPerFloor, 10);
  let wingFlatsCount = 0;

  // Create Wing
  const wingDoc = await Wing.create({
    society: societyId,
    name: wingName,
    floors,
    flatsPerFloor,
  });

  // Generate flats for each floor
  for (let floor = 1; floor <= floors; floor++) {
    const floorFlats = await generateFlatsForFloor(
      wingDoc,
      floor,
      flatsPerFloor,
      flatTypeDefault,
      societyId
    );
    wingFlatsCount += floorFlats;
  }

  return { wingId: wingDoc._id, wingFlatsCount };
};

const generateFlatsForFloor = async (
  wingDoc,
  floor,
  flatsPerFloor,
  flatTypeDefault,
  societyId
) => {
  const flatCreationPromises = [];

  for (let pos = 1; pos <= flatsPerFloor; pos++) {
    const flatLabel = generateFlatLabel(wingDoc.name, floor, pos);
    const flatNumber = Number(`${floor}${String(pos).padStart(2, "0")}`);

    flatCreationPromises.push(
      Flat.create({
        society: societyId,
        wing: wingDoc._id,
        wingName: wingDoc.name,
        floorNumber: floor,
        flatNumber,
        flatPosition: pos,
        flatLabel,
        flatType: flatTypeDefault || "Other",
      })
    );
  }

  await Promise.all(flatCreationPromises);
  return flatsPerFloor;
};

const generateWingsAndFlats = async (wings, societyId) => {
  let totalFlatsCounter = 0;
  const wingIds = [];

  for (const wing of wings) {
    const { wingId, wingFlatsCount } = await generateFlatsForWing(
      wing,
      societyId
    );
    wingIds.push(wingId);
    totalFlatsCounter += wingFlatsCount;
  }

  return { totalFlats: totalFlatsCounter, wingIds };
};

//Controllers
const societyCreation = async (req, res) => {
  try {
    const {
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
      wings,
    } = req.body;

    // Validate input
    validateSocietyInput(req);

    // Prevent duplicate admin profile
    await checkExistingProfile(req.userId);

    // Generate new ObjectId beforehand
    const societyId = new mongoose.Types.ObjectId();

    // Generate wings & flats first (using the generated ID)
    const { totalFlats, wingIds } = await generateWingsAndFlats(
      wings,
      societyId
    );

    // Create society document (instead of createSociety helper)
    const newSociety = await Society.create({
      _id: societyId,
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
      totalFlats,
      wings: wingIds,
    });

    // Assign society to user (instead of assignSocietyToUser helper)
    const updateUserPromise = User.findByIdAndUpdate(
      req.userId,
      { $set: { society: societyId } },
      { new: true, runValidators: true }
    );

    // Create admin profile (instead of createSocietyAdminProfile helper)
    const createProfilePromise = SocietyAdminProfile.create({
      societyAdmin: req.userId,
      society: societyId,
    });

    await Promise.all([updateUserPromise, createProfilePromise]);

    // Final response
    res.status(201).json({
      success: true,
      message: "Society created with wings & flats successfully.",
      data: {
        society: newSociety,
        totalFlatsGenerated: totalFlats,
      },
    });
  } catch (error) {
    console.error("Error creating society:", error);

    const statusCode = error.message.includes("already exists") ? 409 : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || "An error occurred while creating the society.",
      error: error.message,
    });
  }
};

const getSocietyProfile = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found !",
      });
    }

    const society = await Society.findById(profile.society);

    if (!society) {
      return res.status(404).json({
        success: false,
        message: "Society not found !",
      });
    }

    res.status(200).json({
      success: true,
      message: "Society profile fetched successfully.",
      society,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching the society.",
      error: error.message,
    });
  }
};

module.exports = {
  societyCreation,
  getSocietyProfile,
};
