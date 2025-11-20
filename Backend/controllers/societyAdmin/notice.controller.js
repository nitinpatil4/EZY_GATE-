const Notice = require("../../models/notice.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");

const publishNotice = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required.",
      });
    }

    const societyAdminProfile = await SocietyAdminProfile.findOne({
      societyAdmin: req.userId,
    });

    if (!societyAdminProfile) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to publish notices.",
      });
    }

    const newNotice = await Notice.create({
      title,
      description,
      category,
      societyAdmin: req.userId,
      societyAdminProfile: societyAdminProfile._id,
      society: societyAdminProfile.society,
    });

    res.status(201).json({
      success: true,
      message: "Notice published successfully.",
      newNotice,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while publishing the notice.",
      error: error.message,
    });
  }
};

const getNotices = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const admin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    const notices = await Notice.find({ society: admin.society }).sort({
      date: -1,
    });

    if (!notices || notices.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No notices found",
      });
    }

    res.status(200).json({
      success: true,
      count: notices.length,
      notices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching notices",
      error: error.message,
    });
  }
};

module.exports = {
  publishNotice,
  getNotices,
};
