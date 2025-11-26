const ResidentProfile = require("../../models/residentProfile.model");
const User = require("../../models/user.model");

const getResidentProfile = async (req, res) => {
  const residentId = req.userId;

  try {
    const profile = await ResidentProfile.findOne({
      resident: residentId,
    }).populate("resident");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Resident profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resident profile fetched successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching resident profile",
      error: error.message,
    });
  }
};

const updateResidentProfile = async (req, res) => {
  const residentId = req.userId;
  const { name, phone, familyMembers, vehicles } = req.body;

  try {
    // Update user fields
    await User.findByIdAndUpdate(residentId, { name });

    // Update resident profile fields
    const updatedProfile = await ResidentProfile.findOneAndUpdate(
      { resident: residentId },
      { $set: { phone, familyMembers, vehicles } },
      { new: true, runValidators: true }
    ).populate("resident");

    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: "Resident profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resident profile updated successfully",
      profile: updatedProfile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while updating resident profile",
      error: error.message,
    });
  }
};

module.exports = { getResidentProfile, updateResidentProfile };
