const Society = require("../../models/society.model");
const GuardProfile = require("../../models/guardProfile.model");

const getSocieties = async (req, res) => {
  try {
    const societies = await Society.find({});
    res.status(200).json({
      success: true,
      message: "Successfully fetched societies",
      societies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const joinSociety = async (req, res) => {
  const { contactNumber, societyName } = req.body;

  try {
    const society = await Society.findOne({ name: societyName });
    if (!society) return res.status(404).json({ error: "Society not found" });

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
    res.status(500).json({
      error: "Failed to join society",
      details: error.message,
    });
  }
};

module.exports = { getSocieties, joinSociety };
