const Society = require("../../models/society.model");
const ResidentProfile = require("../../models/residentProfile.model");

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
  const { societyName, flatNumber, wing, familyMembers } = req.body;

  try {
    const society = await Society.findOne({ name: societyName });
    if (!society) {
      return res
        .status(404)
        .json({ success: false, message: "Society not found" });
    }

    const newResident = new ResidentProfile({
      resident: req.userId,
      society: society._id,
      flatNumber,
      wing,
      familyMembers,
    });

    await newResident.save();
    res.status(201).json({
      success: true,
      message: "Resident joined society successfully",
      resident: newResident,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to join society",
      error: error.message,
    });
  }
};

module.exports = { getSocieties, joinSociety };
