const ResidentProfile = require("../../models/residentProfile.model");
const Society = require("../../models/society.model");
const SocietyAdminProfile = require("../../models/societyAdminProfile.model");
const User = require("../../models/user.model");
const Visitor = require("../../models/visitor.model");
const Flat = require("../../models/flat.model");
const Wing = require("../../models/wing.model");

//Heper functions
// Validation helpers
const validateSocietyInput = (req) => {
  const { name, address, city, pincode, wings } = req.body;

  if (!name || !address || !city || !pincode) {
    throw new Error("All required fields must be provided.");
  }

  if (!wings || !Array.isArray(wings) || wings.length === 0) {
    throw new Error("Wings information is required.");
  }
};

const checkExistingProfile = async (userId) => {
  const existingProfile = await SocietyAdminProfile.findOne({
    societyAdmin: userId,
  });

  if (existingProfile) {
    throw new Error("A society admin profile for this user already exists.");
  }
};

// Society creation helpers
const createSociety = async (societyData) => {
  return await Society.create(societyData);
};

const assignSocietyToUser = async (userId, societyId) => {
  return await User.findByIdAndUpdate(
    userId,
    { $set: { society: societyId } },
    { new: true, runValidators: true }
  );
};

const createSocietyAdminProfile = async (userId, societyId) => {
  return await SocietyAdminProfile.create({
    societyAdmin: userId,
    society: societyId,
  });
};

// Wing and Flat generation helpers
const generateFlatLabel = (wingName, floor, position) => {
  return `${wingName}-${floor}${String(position).padStart(2, "0")}`;
};

const generateFlatsForWing = async (wing, societyId) => {
  const { wingName, floors, flatsPerFloor, flatTypeDefault } = wing;
  let wingFlatsCount = 0;

  // Create Wing
  const wingDoc = await Wing.create({
    society: societyId,
    name: wingName,
    floors,
    flatsPerFloor,
  });

  // Generate flats for each floor
  for (let floor = 1; floor <= floors; floor++) {
    const floorFlats = await generateFlatsForFloor(
      wingName,
      floor,
      flatsPerFloor,
      flatTypeDefault,
      societyId
    );
    wingFlatsCount += floorFlats;
  }

  return wingFlatsCount;
};

const generateFlatsForFloor = async (
  wingName,
  floor,
  flatsPerFloor,
  flatTypeDefault,
  societyId
) => {
  const flatCreationPromises = [];

  for (let pos = 1; pos <= flatsPerFloor; pos++) {
    const flatLabel = generateFlatLabel(wingName, floor, pos);
    const flatNumber = Number(`${floor}${String(pos).padStart(2, "0")}`);

    flatCreationPromises.push(
      Flat.create({
        society: societyId,
        wing: wingName,
        floorNumber: floor,
        flatNumber,
        flatPosition: pos,
        flatLabel,
        flatType: flatTypeDefault || "Other",
      })
    );
  }

  await Promise.all(flatCreationPromises);
  return flatsPerFloor;
};

const generateWingsAndFlats = async (wings, societyId) => {
  let totalFlatsCounter = 0;

  for (const wing of wings) {
    const wingFlatsCount = await generateFlatsForWing(wing, societyId);
    totalFlatsCounter += wingFlatsCount;
  }

  return totalFlatsCounter;
};

const updateSocietyTotalFlats = async (societyId, totalFlats) => {
  return await Society.findByIdAndUpdate(
    societyId,
    { $set: { totalFlats } },
    { new: true }
  );
};

//Controllers
const societyCreation = async (req, res) => {
  try {
    const {
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
      wings,
    } = req.body;

    // Validate input
    validateSocietyInput(req);

    // Check for existing profile
    await checkExistingProfile(req.userId);

    // Create society
    const newSociety = await createSociety({
      name,
      address,
      city,
      pincode,
      gateCount,
      numberOfBuildings,
    });

    // Assign society to user and create admin profile
    await Promise.all([
      assignSocietyToUser(req.userId, newSociety._id),
      createSocietyAdminProfile(req.userId, newSociety._id),
    ]);

    // Generate wings and flats
    const totalFlatsCounter = await generateWingsAndFlats(
      wings,
      newSociety._id
    );

    // Update society with total flats count
    await updateSocietyTotalFlats(newSociety._id, totalFlatsCounter);

    // Final response
    res.status(201).json({
      success: true,
      message: "Society created with wings & flats successfully.",
      data: {
        society: newSociety,
        totalFlatsGenerated: totalFlatsCounter,
      },
    });
  } catch (error) {
    console.error("Error creating society:", error);

    const statusCode = error.message.includes("already exists") ? 409 : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || "An error occurred while creating the society.",
      error: error.message,
    });
  }
};

// Create Society + Wings + Flats
// const societyCreation = async (req, res) => {
//   try {
//     const {
//       name,
//       address,
//       city,
//       pincode,
//       gateCount,
//       numberOfBuildings,
//       wings,
//     } = req.body;

//     if (!name || !address || !city || !pincode) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields must be provided.",
//       });
//     }

//     if (!wings || !Array.isArray(wings) || wings.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Wings information is required.",
//       });
//     }

//     const newSociety = await Society.create({
//       name,
//       address,
//       city,
//       pincode,
//       gateCount,
//       numberOfBuildings,
//     });

//     // Assign Society to user
//     const updatedUser = await User.findByIdAndUpdate(
//       req.userId,
//       { $set: { societyId: newSociety._id } },
//       { new: true, runValidators: true }
//     );

//     //  Check profile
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

//     // Process Wings and Auto-Generate Flats
//     let totalFlatsCounter = 0;

//     for (const wing of wings) {
//       const { wingName, floors, flatsPerFloor, flatTypeDefault } = wing;

//       //  Create Wing
//       const wingDoc = await Wing.create({
//         societyId: newSociety._id,
//         name: wingName,
//         floors,
//         flatsPerFloor,
//       });

//       //  Auto generate Flats for this Wing
//       for (let floor = 1; floor <= floors; floor++) {
//         for (let pos = 1; pos <= flatsPerFloor; pos++) {
//           const flatLabel = `${wingName}-${floor}${String(pos).padStart(
//             2,
//             "0"
//           )}`;

//           await Flat.create({
//             societyId: newSociety._id,
//             wing: wingName,
//             floorNumber: floor,
//             flatNumber: Number(`${floor}${String(pos).padStart(2, "0")}`),
//             flatPosition: pos,
//             flatLabel,
//             flatType: flatTypeDefault || "Other",
//           });

//           totalFlatsCounter++;
//         }
//       }
//     }

//     //  Update Society.totalFlats
//     await Society.findByIdAndUpdate(newSociety._id, {
//       $set: { totalFlats: totalFlatsCounter },
//     });

//     // Final response
//     res.status(201).json({
//       success: true,
//       message: "Society created with wings & flats successfully.",
//       data: {
//         society: newSociety,
//         totalFlatsGenerated: totalFlatsCounter,
//       },
//     });
//   } catch (error) {
//     console.error("Error creating society:", error);
//     res.status(500).json({
//       success: false,
//       message: "An error occurred while creating the society.",
//       error: error.message,
//     });
//   }
// };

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

    const society = await Society.findById(profile.society);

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

module.exports = {
  societyCreation,
  getSocietyProfile,
};
