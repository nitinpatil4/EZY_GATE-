// const Complaint = require("../../models/complaint.model");
// const GuardProfile = require("../../models/guardProfile.model");
// const Notice = require("../../models/notice.model");
// const Poll = require("../../models/poll.model");
// const ResidentProfile = require("../../models/residentProfile.model");
// const Society = require("../../models/society.model");
// const SocietyAdminProfile = require("../../models/societyAdminProfile.model");
// const User = require("../../models/user.model");
// const Visitor = require("../../models/visitor.model");

// // Create Society
// const societyCreation = async (req, res) => {
//   try {
//     const {
//       name,
//       address,
//       city,
//       pincode,
//       gateCount,
//       numberOfBuildings,
//       totalFlats,
//     } = req.body;

//     if (!name || !address || !city || !pincode) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields must be provided.",
//       });
//     }

//     const newSociety = new Society({
//       name,
//       address,
//       city,
//       pincode,
//       gateCount,
//       numberOfBuildings,
//       totalFlats,
//     });

//     await newSociety.save();

//     const updatedUser = await User.findByIdAndUpdate(
//       req.userId,
//       { $set: { societyId: newSociety._id } },
//       { new: true, runValidators: true }
//     );

//     // Check for existing SA profile
//     const existingProfile = await SocietyAdminProfile.findOne({
//       societyAdmin: req.userId,
//     });

//     if (existingProfile) {
//       return res.status(409).json({
//         success: false,
//         message: "A society admin profile for this user already exists.",
//       });
//     }

//     await SocietyAdminProfile.create({
//       societyAdmin: req.userId,
//       society: newSociety._id,
//     });

//     const userResponse = {
//       id: updatedUser._id,
//       name: updatedUser.name,
//       email: updatedUser.email,
//       role: updatedUser.role,
//       societyId: updatedUser.societyId || null,
//       createdAt: updatedUser.createdAt,
//     };

//     res.status(201).json({
//       success: true,
//       message: "Society created successfully.",
//       data: { newSociety, user: userResponse },
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while creating the society.",
//       error: error.message,
//     });
//   }
// };

// // Society Admin Profile
// const getSocietyAdminProfile = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const profile = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     }).populate("societyAdmin");

//     if (!profile) {
//       return res.status(404).json({
//         success: false,
//         message: "SA profile not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "SA profile fetched successfully",
//       profile,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error while fetching societ admin profile",
//       error: error.message,
//     });
//   }
// };

// const getSocietyProfile = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const profile = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!profile) {
//       return res.status(404).json({
//         success: false,
//         message: "Profile not found !",
//       });
//     }

//     const society = await Society.findById(profile.society);

//     if (!society) {
//       return res.status(404).json({
//         success: false,
//         message: "Society not found !",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Society profile fetched successfully.",
//       society,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while fetching the society.",
//       error: error.message,
//     });
//   }
// };

// // Publish Notice
// const publishNotice = async (req, res) => {
//   try {
//     const { title, description, category } = req.body;

//     if (!title || !description) {
//       return res.status(400).json({
//         success: false,
//         message: "Title and description are required.",
//       });
//     }

//     const societyAdminProfile = await SocietyAdminProfile.findOne({
//       societyAdmin: req.userId,
//     });

//     if (!societyAdminProfile) {
//       return res.status(403).json({
//         success: false,
//         message: "You are not authorized to publish notices.",
//       });
//     }

//     const newNotice = await Notice.create({
//       title,
//       description,
//       category,
//       societyAdmin: req.userId,
//       societyAdminProfile: societyAdminProfile._id,
//       society: societyAdminProfile.society,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Notice published successfully.",
//       newNotice,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while publishing the notice.",
//       error: error.message,
//     });
//   }
// };

// // Publish Poll
// const publishPoll = async (req, res) => {
//   try {
//     const { question, options, expiresAt } = req.body;

//     const profile = await SocietyAdminProfile.findOne({
//       societyAdmin: req.userId,
//     });

//     if (!profile) {
//       return res.status(404).json({
//         success: false,
//         message: "Admin profile not found",
//       });
//     }

//     const formattedOptions = options.map((opt) =>
//       typeof opt === "string" ? { text: opt } : opt
//     );

//     const newPoll = await Poll.create({
//       question,
//       options: formattedOptions,
//       societyAdminProfile: profile._id,
//       societyAdmin: req.userId,
//       society: profile.society,
//       expiresAt: expiresAt || null,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Poll published successfully.",
//       poll: newPoll,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while publishing the poll.",
//       error: error.message,
//     });
//   }
// };

// // Fetch Directories
// const getResidentDirectory = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const admin = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!admin) {
//       return res.status(404).json({ message: "Society admin not found" });
//     }

//     const residents = await ResidentProfile.find({
//       society: admin.society,
//     }).populate("resident", "name");

//     res.status(200).json({
//       success: true,
//       message: "Successfully fetched resident list",
//       residents,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// const getGuardDirectory = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const admin = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!admin) {
//       return res.status(404).json({ message: "Society admin not found" });
//     }

//     const guards = await GuardProfile.find({
//       society: admin.society,
//     }).populate("guard");

//     res.status(200).json({
//       success: true,
//       message: "Successfully fetched guard list",
//       guards,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// const getVisitorDirectory = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const admin = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!admin) {
//       return res.status(404).json({ message: "Society admin not found" });
//     }

//     const visitors = await Visitor.find({ society: admin.society });

//     res.status(200).json({
//       success: true,
//       message: "Successfully fetched visitor list",
//       visitors,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // Fetch Notices
// const getNotices = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const admin = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     const notices = await Notice.find({ society: admin.society }).sort({
//       date: -1,
//     });

//     if (!notices || notices.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No notices found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       count: notices.length,
//       notices,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error while fetching notices",
//       error: error.message,
//     });
//   }
// };

// // Fetch Polls
// const getPolls = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const polls = await Poll.find({ societyAdmin: societyAdminId });

//     res.status(201).json({
//       success: true,
//       message: "Fetched polls successfully.",
//       polls,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "An error occurred getting the polls.",
//       error: error.message,
//     });
//   }
// };

// // Fetch Complaints
// const getComplaints = async (req, res) => {
//   try {
//     const adminId = req.userId;

//     const profile = await SocietyAdminProfile.findOne({
//       societyAdmin: adminId,
//     }).populate("society", "name");

//     if (!profile) {
//       return res.status(404).json({ message: "Admin profile not found" });
//     }

//     const { status, urgency, category } = req.query;
//     const filter = { society: profile.society._id };

//     if (status) filter.status = status;
//     if (urgency) filter.urgency = urgency;
//     if (category) filter.category = category;

//     const complaints = await Complaint.find(filter)
//       .populate("resident", "name email")
//       .populate("residentProfile", "flatNumber block")
//       .populate("society", "name")
//       .sort({ createdAt: -1 });

//     res.status(200).json({
//       society: profile.society.name,
//       count: complaints.length,
//       complaints,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Server error while fetching complaints for admin",
//       error: error.message,
//     });
//   }
// };

// // Unimplemented Methods
// const addResident = async (req, res) => {
//   const societyAdminId = req.userId;
// };

// const getResident = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const { residentId } = req.params;

//     // Validate residentId
//     if (!residentId) {
//       return res.status(400).json({
//         success: false,
//         message: "Resident ID is required",
//       });
//     }

//     // Find resident profile and populate resident details
//     const residentProfile = await ResidentProfile.findOne({
//       resident: residentId,
//     }).populate("resident", "-password"); // Exclude password field

//     console.log(residentProfile);

//     // Check if resident profile exists
//     if (!residentProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Resident profile not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Resident profile retrieved successfully",
//       residentProfile,
//     });
//   } catch (error) {
//     console.error("Error in viewResident:", error);
//     return res.status(500).json({
//       success: false,
//       message: "An error occurred while fetching resident profile",
//       error: error.message,
//     });
//   }
// };

// const getGuard = async (req, res) => {
//   const societyAdminId = req.userId;

//   try {
//     const { guardId } = req.params;

//     // Validate guardId
//     if (!guardId) {
//       return res.status(400).json({
//         success: false,
//         message: "Guard ID is required",
//       });
//     }

//     // Find guard profile and populate guard details
//     const guardProfile = await GuardProfile.findOne({
//       guard: guardId,
//     }).populate("guard", "-password"); // Exclude password field

//     // Check if guard profile exists
//     if (!guardProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Guard profile not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Guard profile retrieved successfully",
//       data: guardProfile,
//     });
//   } catch (error) {
//     console.error("Error in viewGuard:", error);
//     return res.status(500).json({
//       success: false,
//       message: "An error occurred while fetching guard profile",
//       error: error.message,
//     });
//   }
// };

// const deleteResident = async (req, res) => {
//   try {
//     const { residentId } = req.params;

//     if (!residentId) {
//       return res.status(400).json({
//         success: false,
//         message: "Resident ID is required",
//       });
//     }

//     const residentProfile = await ResidentProfile.findOne({
//       resident: residentId,
//     });

//     if (!residentProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Resident profile not found",
//       });
//     }

//     await ResidentProfile.findByIdAndDelete(residentProfile._id);
//     await User.findByIdAndDelete(residentId);
//     console.log("deleted resident");

//     res.status(200).json({
//       success: true,
//       message: "Resident deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while deleting the resident.",
//       error: error.message,
//     });
//   }
// };

// const deleteGuard = async (req, res) => {
//   try {
//     const { guardId } = req.params;

//     if (!guardId) {
//       return res.status(400).json({
//         success: false,
//         message: "Guard ID is required",
//       });
//     }

//     const guardProfile = await GuardProfile.findOne({
//       guard: guardId,
//     });

//     if (!guardProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Guard profile not found",
//       });
//     }

//     await GuardProfile.findByIdAndDelete(guardProfile._id);
//     await User.findByIdAndDelete(guardId);

//     res.status(200).json({
//       success: true,
//       message: "Guard deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while deleting the guard.",
//       error: error.message,
//     });
//   }
// };
// // =====================
// // Export
// // =====================
// module.exports = {
//   societyCreation,
//   publishNotice,
//   publishPoll,
//   getResidentDirectory,
//   getVisitorDirectory,
//   getGuardDirectory,
//   getNotices,
//   getPolls,
//   getComplaints,
//   getSocietyProfile,
//   getSocietyAdminProfile,
//   getGuard,
//   getResident,
//   deleteResident,
//   deleteGuard,
// };
