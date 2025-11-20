const ResidentProfile = require("../../models/residentProfile.model");
const Notice = require("../../models/notice.model");

const getNotices = async (req, res) => {
  const residentId = req.userId;

  try {
    const profile = await ResidentProfile.findOne({ resident: residentId });
    const notices = await Notice.find({ society: profile.society }).sort({
      date: -1,
    });

    if (!notices.length) {
      return res
        .status(404)
        .json({ success: false, message: "No notices found" });
    }

    res.status(200).json({ success: true, count: notices.length, notices });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Server error while fetching notices",
        error: error.message,
      });
  }
};

module.exports = { getNotices };
