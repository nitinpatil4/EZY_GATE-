const Complaint = require("../../models/complaint.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");

const getComplaints = async (req, res) => {
  try {
    const adminId = req.userId;

    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: adminId,
    }).populate("society", "name");

    if (!profile) {
      return res.status(404).json({ message: "Admin profile not found" });
    }

    const { status, urgency, category } = req.query;
    const filter = { society: profile.society._id };

    if (status) filter.status = status;
    if (urgency) filter.urgency = urgency;
    if (category) filter.category = category;

    const complaints = await Complaint.find(filter)
      .populate("resident", "name email")
      .populate("residentProfile", "flatNumber block")
      .populate("society", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      society: profile.society.name,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while fetching complaints for admin",
      error: error.message,
    });
  }
};

module.exports = {
  getComplaints,
};
