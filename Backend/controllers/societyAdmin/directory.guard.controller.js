const GuardProfile = require("../../models/guardProfile.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");
const User = require("../../models/user.model");

const getGuardDirectory = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const admin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!admin) {
      return res.status(404).json({ message: "Society admin not found" });
    }

    const guards = await GuardProfile.find({
      society: admin.society,
    }).populate("guard");

    res.status(200).json({
      success: true,
      message: "Successfully fetched guard list",
      guards,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getGuard = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const { guardId } = req.params;

    if (!guardId) {
      return res.status(400).json({
        success: false,
        message: "Guard ID is required",
      });
    }

    const guardProfile = await GuardProfile.findOne({
      guard: guardId,
    }).populate("guard", "-password");

    if (!guardProfile) {
      return res.status(404).json({
        success: false,
        message: "Guard profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Guard profile retrieved successfully",
      data: guardProfile,
    });
  } catch (error) {
    console.error("Error in viewGuard:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while fetching guard profile",
      error: error.message,
    });
  }
};

const deleteGuard = async (req, res) => {
  try {
    const { guardId } = req.params;

    if (!guardId) {
      return res.status(400).json({
        success: false,
        message: "Guard ID is required",
      });
    }

    const guardProfile = await GuardProfile.findOne({
      guard: guardId,
    });

    if (!guardProfile) {
      return res.status(404).json({
        success: false,
        message: "Guard profile not found",
      });
    }

    await GuardProfile.findByIdAndDelete(guardProfile._id);
    await User.findByIdAndDelete(guardId);

    res.status(200).json({
      success: true,
      message: "Guard deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while deleting the guard.",
      error: error.message,
    });
  }
};

module.exports = {
  getGuardDirectory,
  getGuard,
  deleteGuard,
};
