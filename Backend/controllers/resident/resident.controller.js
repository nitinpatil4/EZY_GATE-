// const ResidentProfile = require("../../models/residentProfile.model");
// const Society = require("../../models/society.model");
// const Visitor = require("../../models/visitor.model");
// const Poll = require("../../models/poll.model");
// const Notice = require("../../models/notice.model");
// const Complaint = require("../../models/complaint.model");

// const getSocieties = async (req, res) => {
//   try {
//     const societies = await Society.find({});
//     res.status(200).json({
//       success: true,
//       message: "Successfully fetched societies ",
//       societies,
//     });
//   } catch (error) {
//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };

// const joinSociety = async (req, res) => {
//   const { societyName, flatNumber, wing, familyMembers } = req.body;

//   try {
//     // Find society by name
//     const society = await Society.findOne({ name: societyName });
//     if (!society) {
//       return res.status(404).json({
//         success: false,
//         message: "Society not found",
//       });
//     }

//     // Create resident profile linked to the society
//     const newResident = new ResidentProfile({
//       resident: req.userId,
//       society: society._id,
//       flatNumber,
//       wing,
//       familyMembers,
//     });

//     await newResident.save();
//     res.status(201).json({
//       success: true,
//       message: "Resident joined society successfully",
//       resident: newResident,
//     });

//     console.log(newResident);
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to join society",
//       error: error.message,
//     });
//   }
// };

// const getVisitorRequests = async (req, res) => {
//   const residentId = req.user._id;

//   try {
//     const residentProfile = await ResidentProfile.findOne({
//       resident: residentId,
//     });

//     if (!residentProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Resident profile not found",
//       });
//     }

//     const requests = await Visitor.find({
//       flatNumber: residentProfile.flatNumber,
//       wing: residentProfile.wing,
//     }).sort({ createdAt: -1 });

//     if (requests.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No requests found",
//       });
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Requests found successfully",
//       requests,
//     });
//   } catch (error) {
//     console.error("Error fetching visitor requests:", error);
//     return res.status(500).json({
//       success: false,

//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };

// const getPolls = async (req, res) => {
//   const residentId = req.userId;

//   try {
//     const residentProfile = await ResidentProfile.findOne({
//       resident: residentId,
//     });

//     if (!residentProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Resident profile not found",
//       });
//     }

//     const societyId = residentProfile.society;
//     const polls = await Poll.find({ society: societyId }).sort({ date: -1 });

//     if (!polls || polls.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No polls found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       count: polls.length,
//       polls,
//     });
//   } catch (error) {
//     console.error("Error fetching polls:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error while fetching polls",
//       error: error.message,
//     });
//   }
// };

// const votePoll = async (req, res) => {
//   try {
//     const { pollId } = req.params;
//     const { selectedOption } = req.body;
//     const residentId = req.userId;

//     console.log(selectedOption);

//     // Validate input
//     if (selectedOption == undefined) {
//       return res.status(400).json({
//         success: false,
//         message: "Selected option is required",
//       });
//     }

//     // Find the poll
//     const poll = await Poll.findById(pollId);
//     if (!poll) {
//       return res.status(404).json({
//         success: false,
//         message: "Poll not found",
//       });
//     }

//     // Check if poll has expired
//     if (poll.expiresAt && new Date() > poll.expiresAt) {
//       return res.status(400).json({
//         success: false,
//         message: "Poll has expired",
//       });
//     }

//     // Validate selected option index
//     if (selectedOption < 0 || selectedOption >= poll.options.length) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid option selected",
//       });
//     }

//     // Check if resident has already voted
//     const existingVote = poll.responses.find(
//       (response) => response.resident.toString() === residentId
//     );

//     if (existingVote) {
//       return res.status(400).json({
//         success: false,
//         message: "You have already voted on this poll",
//       });
//     }

//     // Add the vote to responses array
//     poll.responses.push({
//       resident: residentId,
//       selectedOption: selectedOption,
//     });

//     // Increment vote count for the selected option
//     poll.options[selectedOption].votes += 1;

//     // Save the updated poll
//     await poll.save();

//     // Return success response with updated poll data
//     res.status(200).json({
//       success: true,
//       message: "Vote recorded successfully",
//       data: {
//         pollId: poll._id,
//         selectedOption: selectedOption,
//         optionText: poll.options[selectedOption].text,
//         totalVotes: poll.options[selectedOption].votes,
//       },
//     });
//   } catch (error) {
//     console.error("Error in votePoll controller:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error",
//       error: process.env.NODE_ENV === "development" ? error.message : undefined,
//     });
//   }
// };

// const approveVisitor = async (req, res) => {
//   const { visitorId } = req.params;
//   try {
//     const visitor = await Visitor.findById(visitorId);

//     if (!visitor) {
//       return res.status(404).json({ message: "Visitor not found" });
//     }

//     visitor.status = "approved";
//     await visitor.save();

//     return res.status(200).json({
//       message: "Visitor approved successfully",
//       visitor,
//     });
//   } catch (error) {
//     console.error("Error approving visitor:", error);
//     return res
//       .status(500)
//       .json({ message: "Internal Server Error", error: error.message });
//   }
// };

// const rejectVisitor = async (req, res) => {
//   const { visitorId } = req.params;

//   try {
//     const visitor = await Visitor.findById(visitorId);
//     if (!visitor) {
//       return res.status(404).json({ message: "Visitor not found" });
//     }

//     visitor.status = "rejected";
//     await visitor.save();

//     return res.status(200).json({
//       message: "Visitor rejected successfully",
//       visitor,
//     });
//   } catch (error) {
//     console.error("Error rejecting visitor:", error);
//     return res
//       .status(500)
//       .json({ message: "Internal Server Error", error: error.message });
//   }
// };

// const getNotices = async (req, res) => {
//   const residentId = req.userId;

//   try {
//     const resident = await ResidentProfile.findOne({ resident: residentId });

//     const societyId = resident.society;
//     const notices = await Notice.find({ society: societyId }).sort({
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
//     console.error("Error fetching notices:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error while fetching notices",
//       error: error.message,
//     });
//   }
// };

// const getResidentProfile = async (req, res) => {
//   const residentId = req.userId;

//   try {
//     const residentProfile = await ResidentProfile.findOne({
//       resident: residentId,
//     }).populate("resident"); // Populate user details

//     if (!residentProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Resident profile not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Resident profile fetched successfully",
//       profile: residentProfile,
//     });
//   } catch (error) {
//     console.error("Error fetching resident profile:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error while fetching resident profile",
//       error: error.message,
//     });
//   }
// };

// const createComplaint = async (req, res) => {
//   try {
//     const { category, title, description, location, urgency } = req.body;

//     // Get resident ID from authenticated user
//     const residentId = req.user._id;

//     // Fetch residentProfile and society from the authenticated user
//     const residentProfile = await ResidentProfile.findOne({
//       resident: residentId,
//     });

//     if (!residentProfile) {
//       return res.status(404).json({ message: "Resident profile not found" });
//     }

//     const societyId = residentProfile.society;

//     const complaint = await Complaint.create({
//       category,
//       title,
//       description,
//       location,
//       urgency,
//       resident: residentId,
//       residentProfile: residentProfile._id,
//       society: societyId,
//       images: [],
//     });

//     res.status(201).json({
//       message: "Complaint submitted successfully",
//       complaint,
//     });
//   } catch (error) {
//     console.error("Error creating complaint:", error);
//     res.status(500).json({
//       message: "Server error while creating complaint",
//       error: error.message,
//     });
//   }
// };

// const getComplaints = async (req, res) => {
//   const residentId = req.userId;

//   try {
//     const profile = await ResidentProfile.findOne({ resident: residentId });

//     if (!profile) {
//       return res.status(404).json({
//         success: false,
//         message: "Profile not found!",
//       });
//     }

//     // Fetch complaints for this resident profile
//     const complaints = await Complaint.find({
//       residentProfile: profile._id,
//     }).sort({ createdAt: -1 }); // Most recent first

//     return res.status(200).json({
//       success: true,
//       message: "Complaints fetched successfully",
//       complaints,
//     });
//   } catch (error) {
//     console.error("Error fetching complaints:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch complaints",
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   joinSociety,
//   getResidentProfile,
//   approveVisitor,
//   getVisitorRequests,
//   rejectVisitor,
//   getNotices,
//   votePoll,
//   getPolls,
//   createComplaint,
//   getComplaints,
//   getSocieties,
// };
