const Poll = require("../../models/poll.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");

const publishPoll = async (req, res) => {
  try {
    const { question, options, expiresAt } = req.body;

    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: req.userId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Admin profile not found",
      });
    }

    const formattedOptions = options.map((opt) =>
      typeof opt === "string" ? { text: opt } : opt
    );

    const newPoll = await Poll.create({
      question,
      options: formattedOptions,
      societyAdminProfile: profile._id,
      societyAdmin: req.userId,
      society: profile.society,
      expiresAt: expiresAt || null,
    });

    res.status(201).json({
      success: true,
      message: "Poll published successfully.",
      poll: newPoll,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while publishing the poll.",
      error: error.message,
    });
  }
};

const getPolls = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const polls = await Poll.find({ societyAdmin: societyAdminId });

    res.status(201).json({
      success: true,
      message: "Fetched polls successfully.",
      polls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred getting the polls.",
      error: error.message,
    });
  }
};

module.exports = {
  publishPoll,
  getPolls,
};
