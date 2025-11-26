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

const markComplaintStatus = async (req, res) => {
  try {
    const adminId = req.userId;
    const complaintId = req.params.id;
    const { status } = req.body; // expecting { status: "resolved" }

    // Validate status
    const allowedStatus = ["pending", "in-progress", "resolved"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message:
          "Invalid status. Allowed values: pending, in-progress, resolved",
      });
    }

    // Get admin profile to verify society
    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: adminId,
    });

    if (!profile) {
      return res.status(404).json({ message: "Admin profile not found" });
    }

    // Find complaint
    const complaint = await Complaint.findById(complaintId);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // Ensure admin belongs to the same society
    if (complaint.society.toString() !== profile.society.toString()) {
      return res.status(403).json({
        message: "Unauthorized: You cannot update this complaint",
      });
    }

    // Update status
    complaint.status = status;
    await complaint.save();

    return res.status(200).json({
      message: "Complaint status updated successfully",
      updatedStatus: complaint.status,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error while updating complaint status",
      error: error.message,
    });
  }
};

module.exports = {
  getComplaints,
  markComplaintStatus,
};
