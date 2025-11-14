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

const getSocietyAdminProfile = async (req, res) => {
  const societyAdminId = req.userId;
  try {
    const profile = await SocietyAdminProfile.find({
      societyAdmin: societyAdminId,
    }).populate("societyAdmin");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "SA profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "SA profile fetched successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching societ admin profile",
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
// controllers/panicAlert.controller.js

// const PanicAlert = require("../models/panicAlert.model");
// const ResidentProfile = require("../models/residentProfile.model");
// const GuardProfile = require("../models/guardProfile.model");
// const SocietyAdminProfile = require("../models/societyAdminProfile.model");
// const User = require("../models/user.model");

// // Create a new panic alert
// const createPanicAlert = async (req, res) => {
//   try {
//     const residentId = req.userId;
//     const { location, additionalNotes } = req.body;

//     // Find resident profile
//     const residentProfile = await ResidentProfile.findOne({
//       resident: residentId,
//     }).populate("society");

//     if (!residentProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Resident profile not found",
//       });
//     }

//     // Create panic alert
//     const panicAlert = new PanicAlert({
//       resident: residentId,
//       residentProfile: residentProfile._id,
//       society: residentProfile.society._id,
//       location: location || `${residentProfile.wing}-${residentProfile.flatNumber}`,
//       additionalNotes,
//       status: "active",
//       raisedAt: new Date(),
//     });

//     await panicAlert.save();

//     // Populate alert with resident details for real-time emission
//     const populatedAlert = await PanicAlert.findById(panicAlert._id)
//       .populate("resident", "name email")
//       .populate("residentProfile", "flatNumber wing");

//     // Emit real-time alert to guards and admins
//     req.io.to(populatedAlert.society.toString()).emit('newPanicAlert', {
//       type: 'NEW_PANIC_ALERT',
//       alert: populatedAlert
//     });

//     res.status(201).json({
//       success: true,
//       message: "Panic alert raised successfully",
//       data: populatedAlert,
//     });
//   } catch (error) {
//     console.error("Create panic alert error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while creating panic alert",
//       error: error.message,
//     });
//   }
// };

// // Get all panic alerts for guards/admins
// const getPanicAlerts = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { status, timeframe } = req.query;

//     let societyId;

//     // Determine society based on user role
//     if (req.user.role === "guard") {
//       const guardProfile = await GuardProfile.findOne({ guard: userId });
//       if (!guardProfile) {
//         return res.status(404).json({
//           success: false,
//           message: "Guard profile not found",
//         });
//       }
//       societyId = guardProfile.society;
//     } else if (req.user.role === "society_admin") {
//       const adminProfile = await SocietyAdminProfile.findOne({
//         societyAdmin: userId,
//       });
//       if (!adminProfile) {
//         return res.status(404).json({
//           success: false,
//           message: "Admin profile not found",
//         });
//       }
//       societyId = adminProfile.society;
//     } else {
//       return res.status(403).json({
//         success: false,
//         message: "Access denied. Only guards and admins can view panic alerts",
//       });
//     }

//     // Build filter
//     const filter = { society: societyId };

//     if (status && status !== "all") {
//       filter.status = status;
//     }

//     if (timeframe) {
//       const timeFilter = new Date();
//       switch (timeframe) {
//         case "24h":
//           timeFilter.setHours(timeFilter.getHours() - 24);
//           break;
//         case "7d":
//           timeFilter.setDate(timeFilter.getDate() - 7);
//           break;
//         case "30d":
//           timeFilter.setDate(timeFilter.getDate() - 30);
//           break;
//       }
//       filter.raisedAt = { $gte: timeFilter };
//     }

//     const alerts = await PanicAlert.find(filter)
//       .populate("resident", "name email")
//       .populate("residentProfile", "flatNumber wing")
//       .populate("resolvedBy", "name")
//       .sort({ raisedAt: -1 });

//     res.status(200).json({
//       success: true,
//       data: alerts,
//       count: alerts.length,
//     });
//   } catch (error) {
//     console.error("Get panic alerts error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while fetching panic alerts",
//       error: error.message,
//     });
//   }
// };

// // Update panic alert status (resolve/acknowledge)
// const updateAlertStatus = async (req, res) => {
//   try {
//     const { alertId } = req.params;
//     const { status, resolutionNotes } = req.body;
//     const userId = req.userId;

//     // Validate status
//     if (!["active", "acknowledged", "resolved"].includes(status)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid status. Must be: active, acknowledged, or resolved",
//       });
//     }

//     const alert = await PanicAlert.findById(alertId);
//     if (!alert) {
//       return res.status(404).json({
//         success: false,
//         message: "Panic alert not found",
//       });
//     }

//     // Update alert
//     alert.status = status;
//     alert.resolvedBy = userId;
//     alert.resolvedAt = status === "resolved" ? new Date() : undefined;
//     alert.resolutionNotes = resolutionNotes;

//     await alert.save();

//     // Populate updated alert for real-time emission
//     const updatedAlert = await PanicAlert.findById(alertId)
//       .populate("resident", "name email")
//       .populate("residentProfile", "flatNumber wing")
//       .populate("resolvedBy", "name");

//     // Emit real-time update
//     req.io.to(updatedAlert.society.toString()).emit('panicAlertUpdated', {
//       type: 'PANIC_ALERT_UPDATED',
//       alert: updatedAlert
//     });

//     res.status(200).json({
//       success: true,
//       message: `Panic alert ${status} successfully`,
//       data: updatedAlert,
//     });
//   } catch (error) {
//     console.error("Update alert status error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while updating panic alert",
//       error: error.message,
//     });
//   }
// };

// // Get emergency contacts for a society
// const getEmergencyContacts = async (req, res) => {
//   try {
//     const userId = req.userId;
//     let societyId;

//     // Determine society based on user role
//     if (req.user.role === "guard") {
//       const guardProfile = await GuardProfile.findOne({ guard: userId });
//       societyId = guardProfile?.society;
//     } else if (req.user.role === "society_admin") {
//       const adminProfile = await SocietyAdminProfile.findOne({
//         societyAdmin: userId,
//       });
//       societyId = adminProfile?.society;
//     } else if (req.user.role === "resident") {
//       const residentProfile = await ResidentProfile.findOne({
//         resident: userId,
//       });
//       societyId = residentProfile?.society;
//     }

//     if (!societyId) {
//       return res.status(404).json({
//         success: false,
//         message: "Society not found for user",
//       });
//     }

//     // Get society-specific emergency contacts
//     const society = await SocietyAdminProfile.findOne({ society: societyId })
//       .populate("society")
//       .populate("societyAdmin", "name phone");

//     const emergencyContacts = [
//       { id: 1, name: "Local Police", phone: "100", type: "emergency" },
//       { id: 2, name: "Fire Department", phone: "101", type: "emergency" },
//       { id: 3, name: "Ambulance", phone: "102", type: "emergency" },
//       {
//         id: 4,
//         name: "Society Manager",
//         phone: society?.societyAdmin?.phone || "9876543210",
//         type: "society",
//       },
//       {
//         id: 5,
//         name: "Security Head",
//         phone: "9876543211",
//         type: "society",
//       },
//     ];

//     res.status(200).json({
//       success: true,
//       data: emergencyContacts,
//     });
//   } catch (error) {
//     console.error("Get emergency contacts error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while fetching emergency contacts",
//       error: error.message,
//     });
//   }
// };

// // Get panic alert statistics
// const getAlertStatistics = async (req, res) => {
//   try {
//     const userId = req.userId;
//     let societyId;

//     if (req.user.role === "guard") {
//       const guardProfile = await GuardProfile.findOne({ guard: userId });
//       societyId = guardProfile?.society;
//     } else if (req.user.role === "society_admin") {
//       const adminProfile = await SocietyAdminProfile.findOne({
//         societyAdmin: userId,
//       });
//       societyId = adminProfile?.society;
//     }

//     if (!societyId) {
//       return res.status(404).json({
//         success: false,
//         message: "Society not found",
//       });
//     }

//     const thirtyDaysAgo = new Date();
//     thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

//     const stats = await PanicAlert.aggregate([
//       {
//         $match: {
//           society: societyId,
//           raisedAt: { $gte: thirtyDaysAgo },
//         },
//       },
//       {
//         $group: {
//           _id: "$status",
//           count: { $sum: 1 },
//         },
//       },
//     ]);

//     const totalAlerts = await PanicAlert.countDocuments({
//       society: societyId,
//       raisedAt: { $gte: thirtyDaysAgo },
//     });

//     const activeAlerts = await PanicAlert.countDocuments({
//       society: societyId,
//       status: "active",
//     });

//     res.status(200).json({
//       success: true,
//       data: {
//         totalAlerts,
//         activeAlerts,
//         statusBreakdown: stats,
//       },
//     });
//   } catch (error) {
//     console.error("Get alert statistics error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while fetching alert statistics",
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   createPanicAlert,
//   getPanicAlerts,
//   updateAlertStatus,
//   getEmergencyContacts,
//   getAlertStatistics,
// };

// const ResidentProfile = require("../models/residentProfile.model");
// const Society = require("../models/society.model");
// const Visitor = require("../models/visitor.model");
// const SocietyAdminProfile = require("../models/societyAdminProfile.model");

// const getOccupancySummary = async (req, res) => {
//   try {
//     const societyAdminId = req.userId;

//     const societyAdminProfile = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!societyAdminProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Society admin profile not found",
//       });
//     }

//     const societyId = societyAdminProfile.society;

//     const society = await Society.findById(societyId);
//     if (!society) {
//       return res.status(404).json({
//         success: false,
//         message: "Society not found",
//       });
//     }

//     const residentProfiles = await ResidentProfile.find({
//       society: societyId,
//     }).populate("resident", "name email");

//     const occupiedUnits = residentProfiles.length;
//     const vacantUnits = Math.max(0, totalUnits - occupiedUnits);
//     const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;

//     res.status(200).json({
//       success: true,
//       data: {
//         totalUnits,
//         occupiedUnits,
//         vacantUnits,
//         occupancyRate,
//         societyName: society.name,
//       },
//     });
//   } catch (error) {
//     console.error("Occupancy summary error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while fetching occupancy summary",
//       error: error.message,
//     });
//   }
// };

// // Get occupancy trends (last 6 months)
// const getOccupancyTrends = async (req, res) => {
//   try {
//     const societyAdminId = req.userId;

//     // Find society admin profile
//     const societyAdminProfile = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!societyAdminProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Society admin profile not found",
//       });
//     }

//     const societyId = societyAdminProfile.society;

//     // Generate last 6 months data
//     const months = [];
//     const currentDate = new Date();

//     for (let i = 5; i >= 0; i--) {
//       const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
//       months.push({
//         month: date.toLocaleString('default', { month: 'short' }),
//         year: date.getFullYear(),
//         startDate: new Date(date.getFullYear(), date.getMonth(), 1),
//         endDate: new Date(date.getFullYear(), date.getMonth() + 1, 0),
//       });
//     }

//     // Calculate occupancy for each month
//     const occupancyTrends = await Promise.all(
//       months.map(async (month) => {
//         // Count residents who joined before end of month and haven't left
//         const residentCount = await ResidentProfile.countDocuments({
//           society: societyId,
//           createdAt: { $lte: month.endDate },
//           $or: [
//             { moveOutDate: { $exists: false } },
//             { moveOutDate: { $gte: month.endDate } },
//             { moveOutDate: null }
//           ]
//         });

//         const society = await Society.findById(societyId);
//         const totalUnits = society.totalFlats || 120;
//         const occupancyRate = totalUnits > 0 ? Math.round((residentCount / totalUnits) * 100) : 0;

//         return {
//           month: month.month,
//           occupancy: occupancyRate,
//           residentCount,
//           totalUnits,
//         };
//       })
//     );

//     res.status(200).json({
//       success: true,
//       data: occupancyTrends,
//     });
//   } catch (error) {
//     console.error("Occupancy trends error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while fetching occupancy trends",
//       error: error.message,
//     });
//   }
// };

// // Get current residents list
// const getCurrentResidents = async (req, res) => {
//   try {
//     const societyAdminId = req.userId;

//     // Find society admin profile
//     const societyAdminProfile = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!societyAdminProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Society admin profile not found",
//       });
//     }

//     const societyId = societyAdminProfile.society;

//     // Get all active resident profiles
//     const residents = await ResidentProfile.find({
//       society: societyId,
//       $or: [
//         { moveOutDate: { $exists: false } },
//         { moveOutDate: { $gte: new Date() } },
//         { moveOutDate: null }
//       ]
//     })
//       .populate("resident", "name email")
//       .select("flatNumber wing resident familyMembers createdAt")
//       .sort({ flatNumber: 1 });

//     // Format response data
//     const formattedResidents = residents.map((resident) => ({
//       unitNumber: `${resident.wing || 'A'}-${resident.flatNumber}`,
//       residentName: resident.resident?.name || 'Vacant',
//       moveInDate: resident.createdAt.toISOString().split('T')[0],
//       leaseEnd: resident.moveOutDate
//         ? resident.moveOutDate.toISOString().split('T')[0]
//         : 'N/A',
//       status: resident.resident ? 'Active' : 'Vacant',
//       familyMembers: resident.familyMembers || 1,
//     }));

//     // Add vacant units
//     const society = await Society.findById(societyId);
//     const totalUnits = society.totalFlats || 120;

//     if (formattedResidents.length < totalUnits) {
//       const occupiedUnits = new Set(residents.map(r => r.flatNumber));

//       // Generate some sample vacant units (in a real app, you'd track all unit numbers)
//       for (let i = 1; i <= totalUnits - formattedResidents.length; i++) {
//         const vacantUnitNum = `C-${300 + i}`;
//         formattedResidents.push({
//           unitNumber: vacantUnitNum,
//           residentName: 'Vacant',
//           moveInDate: '-',
//           leaseEnd: '-',
//           status: 'Vacant',
//           familyMembers: 0,
//         });
//       }
//     }

//     res.status(200).json({
//       success: true,
//       data: formattedResidents,
//     });
//   } catch (error) {
//     console.error("Current residents error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while fetching current residents",
//       error: error.message,
//     });
//   }
// };

// // Generate occupancy report (for download)
// const generateOccupancyReport = async (req, res) => {
//   try {
//     const societyAdminId = req.userId;

//     const societyAdminProfile = await SocietyAdminProfile.findOne({
//       societyAdmin: societyAdminId,
//     });

//     if (!societyAdminProfile) {
//       return res.status(404).json({
//         success: false,
//         message: "Society admin profile not found",
//       });
//     }

//     const societyId = societyAdminProfile.society;

//     // Get all data for comprehensive report
//     const [summary, trends, residents, society] = await Promise.all([
//       getOccupancySummary(req, res).catch(() => null),
//       getOccupancyTrends(req, res).catch(() => null),
//       getCurrentResidents(req, res).catch(() => null),
//       Society.findById(societyId),
//     ]);

//     const report = {
//       generatedAt: new Date().toISOString(),
//       society: {
//         name: society?.name,
//         address: society?.address,
//         totalUnits: society?.totalFlats,
//       },
//       summary: summary?.data,
//       trends: trends?.data,
//       residents: residents?.data,
//     };

//     res.status(200).json({
//       success: true,
//       message: "Occupancy report generated successfully",
//       data: report,
//     });
//   } catch (error) {
//     console.error("Occupancy report error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error while generating occupancy report",
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   getOccupancySummary,
//   getOccupancyTrends,
//   getCurrentResidents,
//   generateOccupancyReport,
// };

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
  getSocietyAdminProfile,
};
