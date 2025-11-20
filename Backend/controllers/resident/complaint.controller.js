const ResidentProfile = require("../../models/residentProfile.model");
const Complaint = require("../../models/complaint.model");

const createComplaint = async (req, res) => {
  try {
    const { category, title, description, location, urgency } = req.body;
    const residentId = req.user._id;

    const profile = await ResidentProfile.findOne({ resident: residentId });
    if (!profile)
      return res.status(404).json({ message: "Resident profile not found" });

    const complaint = await Complaint.create({
      category,
      title,
      description,
      location,
      urgency,
      resident: residentId,
      residentProfile: profile._id,
      society: profile.society,
      images: [],
    });

    res
      .status(201)
      .json({ message: "Complaint submitted successfully", complaint });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating complaint", error: error.message });
  }
};

const getComplaints = async (req, res) => {
  const residentId = req.userId;

  try {
    const profile = await ResidentProfile.findOne({ resident: residentId });
    if (!profile)
      return res
        .status(404)
        .json({ success: false, message: "Profile not found" });

    const complaints = await Complaint.find({
      residentProfile: profile._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Complaints fetched successfully",
      complaints,
    });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to fetch complaints",
        error: error.message,
      });
  }
};

module.exports = { createComplaint, getComplaints };
