const GuardProfile = require("../models/guardProfile.model");
const Society = require("../models/society.model");
const Visitor = require("../models/visitor.model");
const ResidentProfile = require("../models/residentProfile.model");

const joinSociety = async (req, res) => {
  const { contactNumber, societyName } = req.body;

  try {
    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res.status(404).json({ error: "Society not found" });
    }

    const newGuard = new GuardProfile({
      guard: req.userId,
      contactNumber,
      society: society._id,
    });

    await newGuard.save();
    res.status(201).json({
      message: "Guard joined society successfully",
      guard: newGuard,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to join society", details: error.message });
  }
};

const checkInVisitor = async (req, res) => {
  const { visitorName, wing, flatNumber, residentName, gate, contactNumber } =
    req.body;

  try {
    if (
      !visitorName ||
      !wing ||
      !flatNumber ||
      !residentName ||
      !gate ||
      !contactNumber
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Create new visitor record
    const newVisitor = new Visitor({
      name: visitorName,
      residentName,
      flatNumber,
      wing,
      gate,
      contactNumber,
      checkInTime: Date.now(),
    });

    // Save to database
    await newVisitor.save();

    res.status(201).json({
      message: "Visitor approved successfully",
      visitor: newVisitor,
    });
  } catch (error) {
    console.error("Error approving visitor:", error);
    res.status(500).json({
      message: "Server error while approving visitor",
      error: error.message,
    });
  }
};

const getResidentDirectory = async (req, res) => {
  const guardId = req.userId;

  try {
    const guardProfile = await GuardProfile.findOne({ guard: guardId });

    const societyId = guardProfile.society;
    const residents = await ResidentProfile.find({ society: societyId });

    res.status(201).json({
      message: "Visitor approved successfully",
      residents,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while getting residents",
      error: error.message,
    });
  }
};

module.exports = {
  joinSociety,
  checkInVisitor,
  getResidentDirectory,
};
