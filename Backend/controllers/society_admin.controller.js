const Society = require("../models/society.model");

const societyCreation = async (req, res) => {
  try {
    const {
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
      totalFlats,
    } = req.body;

    if (!name || !address || !city || !pincode) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided.",
      });
    }

    const newSociety = new Society({
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
      totalFlats,
    });

    await newSociety.save();

    res.status(201).json({
      success: true,
      message: "Society created successfully.",
      data: newSociety,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while creating the society.",
      error: error.message,
    });
  }
};

module.exports = {
  societyCreation,
};
