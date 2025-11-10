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

const getSocieties = async (req, res) => {
  try {
    const societies = await Society.find({});
    res.status(200).json({
      success: true,
      message: "Successfully fetched societies ",
      societies,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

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
    f;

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

const checkInVisitor = async (req, res) => {
  const { visitorName, wing, flatNumber, residentName, gate, contactNumber } =
    req.body;

  const guardId = req.userId;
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

    const guardProfile = await GuardProfile.findOne({ guard: guardId });
    const societyId = guardProfile.society;

    // Create new visitor record
    const newVisitor = new Visitor({
      name: visitorName,
      society: societyId,
      guardProfile: guardProfile._id,
      residentName,
      flatNumber,
      wing,
      gate,
      contactNumber,
      checkInTime: Date.now(),
    });

    // Save to database
    await newVisitor.save();

    console.log(newVisitor);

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
    const residents = await ResidentProfile.find({
      society: societyId,
    }).populate("resident");

    res.status(201).json({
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
    const societyId = guardProfile.society;

    const visitors = await Visitor.find({ society: societyId });

    res.status(201).json({
      message: "Visitor fetched successfully",
      visitors,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while getting visitors",
      error: error.message,
    });
  }
};
module.exports = {
  getSocieties,
  joinSociety,
  checkInVisitor,
  getResidentDirectory,
  getVisitorDirectory,
  getGuardProfile,
};
