const ResidentProfile = require("../../models/residentProfile.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");
const User = require("../../models/user.model");

const getResidentDirectory = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const admin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!admin) {
      return res.status(404).json({ message: "Society admin not found" });
    }

    const residents = await ResidentProfile.find({
      society: admin.society,
    }).populate("resident", "name");

    res.status(200).json({
      success: true,
      message: "Successfully fetched resident list",
      residents,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getResident = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const { residentId } = req.params;

    if (!residentId) {
      return res.status(400).json({
        success: false,
        message: "Resident ID is required",
      });
    }

    const residentProfile = await ResidentProfile.findOne({
      resident: residentId,
    }).populate("resident", "-password");

    if (!residentProfile) {
      return res.status(404).json({
        success: false,
        message: "Resident profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Resident profile retrieved successfully",
      residentProfile,
    });
  } catch (error) {
    console.error("Error in viewResident:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while fetching resident profile",
      error: error.message,
    });
  }
};

const deleteResident = async (req, res) => {
  try {
    const { residentId } = req.params;

    if (!residentId) {
      return res.status(400).json({
        success: false,
        message: "Resident ID is required",
      });
    }

    const residentProfile = await ResidentProfile.findOne({
      resident: residentId,
    });

    if (!residentProfile) {
      return res.status(404).json({
        success: false,
        message: "Resident profile not found",
      });
    }

    await ResidentProfile.findByIdAndDelete(residentProfile._id);
    await User.findByIdAndDelete(residentId);
    console.log("deleted resident");

    res.status(200).json({
      success: true,
      message: "Resident deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while deleting the resident.",
      error: error.message,
    });
  }
};

module.exports = {
  getResidentDirectory,
  getResident,
  deleteResident,
};
