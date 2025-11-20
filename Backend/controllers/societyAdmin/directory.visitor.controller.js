const SocietyAdminProfile = require("../../models/societyAdminProfile.model");
const Visitor = require("../../models/visitor.model");

const getVisitorDirectory = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const admin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!admin) {
      return res.status(404).json({ message: "Society admin not found" });
    }

    const visitors = await Visitor.find({ society: admin.society });

    res.status(200).json({
      success: true,
      message: "Successfully fetched visitor list",
      visitors,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getVisitorDirectory,
};
