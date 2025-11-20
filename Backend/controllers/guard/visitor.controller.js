const GuardProfile = require("../../models/guardProfile.model");
const Visitor = require("../../models/visitor.model");

const checkInVisitor = async (req, res) => {
  const {
    name,
    wing,
    flatNumber,
    residentName,
    gate,
    contactNumber,
    purpose,
    isDelivery,
  } = req.body;
  const guardId = req.userId;

  try {
    if (
      !name ||
      !wing ||
      !flatNumber ||
      !residentName ||
      !gate ||
      !contactNumber
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const guardProfile = await GuardProfile.findOne({ guard: guardId });
    if (!guardProfile)
      return res.status(404).json({ message: "Guard profile not found" });

    const newVisitor = new Visitor({
      name,
      society: guardProfile.society,
      guardProfile: guardProfile._id,
      residentName,
      flatNumber,
      wing,
      gate,
      contactNumber,
      purpose,
      isDelivery,
      checkInTime: Date.now(),
    });

    const savedVisitor = await newVisitor.save();

    res.status(201).json({
      message: "Visitor checked in successfully",
      visitor: savedVisitor,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while checking in visitor",
      error: error.message,
    });
  }
};

module.exports = { checkInVisitor };
