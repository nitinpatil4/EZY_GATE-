const SocietyAdminProfile = require("../../models/societyAdminProfile.model");

const getSocietyAdminProfile = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    }).populate("societyAdmin");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "SA profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "SA profile fetched successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching societ admin profile",
      error: error.message,
    });
  }
};

module.exports = {
  getSocietyAdminProfile,
};
