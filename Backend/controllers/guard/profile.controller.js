const GuardProfile = require("../../models/guardProfile.model");

const getGuardProfile = async (req, res) => {
  const guardId = req.userId;

  try {
    const profile = await GuardProfile.findOne({ guard: guardId })
      .populate("guard")
      .populate("society");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Guard profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Guard profile fetched successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching guard profile",
      error: error.message,
    });
  }
};

module.exports = { getGuardProfile };
