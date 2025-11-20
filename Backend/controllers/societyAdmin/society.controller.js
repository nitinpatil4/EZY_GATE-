const ResidentProfile = require("../../models/residentProfile.model");
const Society = require("../../models/society.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");
const User = require("../../models/user.model");
const Visitor = require("../../models/visitor.model");

// Create Society
const societyCreation = async (req, res) => {
  try {
    const {
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
      totalFlats,
    } = req.body;

    if (!name || !address || !city || !pincode) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided.",
      });
    }

    const newSociety = new Society({
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
      totalFlats,
    });

    await newSociety.save();

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { $set: { societyId: newSociety._id } },
      { new: true, runValidators: true }
    );

    // Check for existing SA profile
    const existingProfile = await SocietyAdminProfile.findOne({
      societyAdmin: req.userId,
    });

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: "A society admin profile for this user already exists.",
      });
    }

    await SocietyAdminProfile.create({
      societyAdmin: req.userId,
      society: newSociety._id,
    });

    const userResponse = {
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      societyId: updatedUser.societyId || null,
      createdAt: updatedUser.createdAt,
    };

    res.status(201).json({
      success: true,
      message: "Society created successfully.",
      data: { newSociety, user: userResponse },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while creating the society.",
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
