const GuardProfile = require("../../models/guardProfile.model");
const ResidentProfile = require("../../models/residentProfile.model");
const Visitor = require("../../models/visitor.model");

const getResidentDirectory = async (req, res) => {
  const guardId = req.userId;
  try {
    const guardProfile = await GuardProfile.findOne({ guard: guardId });
    const residents = await ResidentProfile.find({
      society: guardProfile.society,
    }).populate("resident");

    res.status(200).json({
      message: "Residents fetched successfully",
      residents,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while getting residents",
      error: error.message,
    });
  }
};

const getVisitorDirectory = async (req, res) => {
  const guardId = req.userId;
  try {
    const guardProfile = await GuardProfile.findOne({ guard: guardId });
    const visitors = await Visitor.find({ society: guardProfile.society });

    res.status(200).json({
      message: "Visitors fetched successfully",
      visitors,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while getting visitors",
      error: error.message,
    });
  }
};

module.exports = { getResidentDirectory, getVisitorDirectory };
