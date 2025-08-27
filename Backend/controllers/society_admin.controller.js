const Society = require("../models/society.model");
const SocietyAdminProfile = require("../models/societyAdminProfile.model");
const Notice = require("../models/notice.model");
const User = require("../models/user.model");
const Poll = require("../models/poll.model");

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
      data: newNotice,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while publishing the notice.",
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
    const { question, options } = req.body;

    const profile = await SocietyAdminProfile.findOne({
      societyAdmin: req.userId,
    });

    const newPoll = await Poll.create({
      question: question,
      options: options,
      societyAdminProfile: profile._id,
    });

    res.status(201).json({
      success: true,
      message: "Poll published successfully.",
      data: newPoll,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while publishing the poll.",
      error: error.message,
    });
  }
};

const getResidentDirectory = async (req, res) => {
  try {
    const { societyId } = req.params; // societyId should come from route params

    if (!societyId) {
      return res.status(400).json({ message: "Society ID is required" });
    }

    const residents = await ResidentProfile.find({ society: societyId })
      .populate("resident", "name email phone") // populate basic user details
      .populate("society", "name address city"); // optional society info

    if (!residents || residents.length === 0) {
      return res
        .status(404)
        .json({ message: "No residents found for this society" });
    }

    res.status(200).json({
      message: "Resident directory fetched successfully",
      residents,
    });
  } catch (error) {
    console.error("Error fetching resident directory:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  societyCreation,
  publishNotice,
  publishPoll,
  getResidentDirectory,
};
