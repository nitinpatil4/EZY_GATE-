const ResidentProfile = require("../../models/residentProfile.model");
const Visitor = require("../../models/visitor.model");

const getVisitorRequests = async (req, res) => {
  const residentId = req.user._id;

  try {
    const profile = await ResidentProfile.findOne({ resident: residentId });
    if (!profile)
      return res
        .status(404)
        .json({ success: false, message: "Resident profile not found" });

    const requests = await Visitor.find({
      flatNumber: profile.flatNumber,
      wing: profile.wing,
    }).sort({ createdAt: -1 });

    if (requests.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No requests found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Requests found", requests });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const approveVisitor = async (req, res) => {
  const { visitorId } = req.params;
  try {
    const visitor = await Visitor.findById(visitorId);
    if (!visitor) return res.status(404).json({ message: "Visitor not found" });

    visitor.status = "approved";
    await visitor.save();

    res.status(200).json({ message: "Visitor approved successfully", visitor });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

const rejectVisitor = async (req, res) => {
  const { visitorId } = req.params;

  try {
    // Validate visitorId format
    if (!visitorId || !visitorId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid visitor ID format" });
    }

    const visitor = await Visitor.findById(visitorId);

    if (!visitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }

    // Optional: Check if visitor is already rejected
    if (visitor.status === "rejected") {
      return res.status(400).json({ message: "Visitor is already rejected" });
    }

    visitor.status = "rejected";
    await visitor.save();

    res.status(200).json({
      message: "Visitor rejected successfully",
      visitor,
    });
  } catch (error) {
    console.error("Error rejecting visitor:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = { getVisitorRequests, approveVisitor, rejectVisitor };
