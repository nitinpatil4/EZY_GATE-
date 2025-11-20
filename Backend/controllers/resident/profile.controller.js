const ResidentProfile = require("../../models/residentProfile.model");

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

module.exports = { getResidentProfile };
