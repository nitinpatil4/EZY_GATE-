const Society = require("../models/society.model");
const SocietyAdminProfile = require("../models/societyAdminProfile.model");
const Notice = require("../models/notice.model");
const User = require("../models/user.model");
const Poll = require("../models/poll.model");
const ResidentProfile = require("../models/residentProfile.model");
const GuardProfile = require("../models/guardProfile.model");
const Visitor = require("../models/visitor.model");
const Complaint = require("../models/complaint.model");

const publishNotice = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required.",
      });
    }

    // Find the society admin profile to get the societyAdmin ID
    const societyAdminProfile = await SocietyAdminProfile.findOne({
      societyAdmin: req.userId,
    });

    if (!societyAdminProfile) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to publish notices.",
      });
    }

    const societyId = societyAdminProfile.society;

    // create notice with all necessary references
    const newNotice = await Notice.create({
      title,
      description,
      category,
      societyAdmin: req.userId, // user account
      societyAdminProfile: societyAdminProfile._id, // profile ID
      society: societyId, // society ID from profile
    });

    res.status(201).json({
      success: true,
      message: "Notice published successfully.",
      newNotice,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while publishing the notice.",
      error: error.message,
    });
  }
};

const getSocietyProfile = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found !",
      });
    }

    const societyId = profile.society;

    const society = await Society.findById(societyId);

    if (!society) {
      return res.status(404).json({
        success: false,
        message: "Society not found !",
      });
    }

    res.status(200).json({
      success: true,
      message: "Society profile fetched successfully.",
      society,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching the society.",
      error: error.message,
    });
  }
};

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
    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      {
        $set: {
          societyId: newSociety._id,
        },
      },
      { new: true, runValidators: true }
    );

    //Creating society admin profile
    console.log("SAProfile to be created");

    // Check if a profile already exists for this admin
    const existingProfile = await SocietyAdminProfile.findOne({
      societyAdmin: req.userId,
    });

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: "A society admin profile for this user already exists.",
      });
    }

    await SocietyAdminProfile.create({
      societyAdmin: req.userId,
      society: newSociety._id,
    });

    console.log("SAProfile created ");

    //Response
    const userResponse = {
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      societyId: updatedUser.societyId || null,
      createdAt: updatedUser.createdAt,
    };

    res.status(201).json({
      success: true,
      message: "Society created successfully.",
      data: { newSociety, user: userResponse },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while creating the society.",
      error: error.message,
    });
  }
};

const publishPoll = async (req, res) => {
  try {
    const { question, options, expiresAt } = req.body;

    // find admin profile (must contain society reference)
    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: req.userId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Admin profile not found",
      });
    }

    // transform options if frontend sends only strings
    const formattedOptions = options.map((opt) =>
      typeof opt === "string" ? { text: opt } : opt
    );

    const newPoll = await Poll.create({
      question,
      options: formattedOptions,
      societyAdminProfile: profile._id,
      societyAdmin: req.userId,
      society: profile.society,
      expiresAt: expiresAt || null,
    });

    res.status(201).json({
      success: true,
      message: "Poll published successfully.",
      poll: newPoll,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while publishing the poll.",
      error: error.message,
    });
  }
};

const getPolls = async (req, res) => {
  const societyAdminId = req.userId;
  try {
    const polls = await Poll.find({ societyAdmin: societyAdminId });

    res.status(201).json({
      success: true,
      message: "fetched polls successfully.",
      polls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred getting the polls.",
      error: error.message,
    });
  }
};

const getResidentDirectory = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    const societyAdmin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!societyAdmin) {
      return res.status(404).json({ message: "Society admin not found" });
    }

    const societyId = societyAdmin.society;

    // Find residents and populate user info
    const residents = await ResidentProfile.find({
      society: societyId,
    }).populate("resident", "name"); // choose which fields you want

    res.status(200).json({
      success: true,
      message: "Successfully fetched resident list",
      residents,
    });
  } catch (error) {
    console.error("Error fetching resident directory:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getGuardDirectory = async (req, res) => {
  const societyAdminId = req.userId;

  try {
    // Find society admin profile
    const societyAdmin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!societyAdmin) {
      return res.status(404).json({ message: "Society admin not found" });
    }

    const societyId = societyAdmin.society;

    const guards = await GuardProfile.find({
      society: societyId,
    }).populate("guard");

    res.status(200).json({
      success: true,
      message: "Successfully fetched guard list",
      guards,
    });
  } catch (error) {
    console.error("Error fetching guard directory:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getVisitorDirectory = async (req, res) => {
  const societyAdminId = req.userId;
  try {
    const societyAdmin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    if (!societyAdmin) {
      return res.status(404).json({ message: "Society admin not found" });
    }

    const societyId = societyAdmin.society;
    const visitors = await Visitor.find({ society: societyId });

    res.status(200).json({
      success: true,
      message: "Successfully fetched visitor list",
      visitors,
    });
  } catch (error) {
    console.error("Error fetching visitor directory:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getNotices = async (req, res) => {
  const societyAdminId = req.userId;
  try {
    const societyAdmin = await SocietyAdminProfile.findOne({
      societyAdmin: societyAdminId,
    });

    const societyId = societyAdmin.society;

    const notices = await Notice.find({ society: societyId }).sort({
      date: -1,
    });

    if (!notices || notices.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No notices found",
      });
    }

    res.status(200).json({
      success: true,
      count: notices.length,
      notices,
    });
  } catch (error) {
    console.error("Error fetching notices:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching notices",
      error: error.message,
    });
  }
};

const getComplaints = async (req, res) => {
  try {
    const adminId = req.userId;
    if (!adminId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: Admin ID missing" });
    }

    // Step 1: Find admin’s profile to get society reference
    const societyAdminProfile = await SocietyAdminProfile.findOne({
      societyAdmin: adminId,
    }).populate("society", "name");

    if (!societyAdminProfile) {
      return res.status(404).json({ message: "Admin profile not found" });
    }

    const societyId = societyAdminProfile.society._id;

    // Step 2: Extract optional filters
    const { status, urgency, category } = req.query;
    const filter = { society: societyId };
    if (status) filter.status = status;
    if (urgency) filter.urgency = urgency;
    if (category) filter.category = category;

    // Step 3: Fetch all complaints for this society
    const complaints = await Complaint.find(filter)
      .populate("resident", "name email")
      .populate("residentProfile", "flatNumber block")
      .populate("society", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      society: societyAdminProfile.society.name,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    console.error("Error fetching complaints for admin:", error);
    res.status(500).json({
      message: "Server error while fetching complaints for admin",
      error: error.message,
    });
  }
};

module.exports = {
  societyCreation,
  publishNotice,
  publishPoll,
  getResidentDirectory,
  getVisitorDirectory,
  getGuardDirectory,
  getNotices,
  getPolls,
  getComplaints,
  getSocietyProfile,
};
