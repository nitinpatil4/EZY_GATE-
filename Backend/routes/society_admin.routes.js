const express = require("express");
const router = express.Router();

const controller = require("../controllers/societyAdmin");

// Society
router.post("/create-society", controller.societyCreation);
router.get("/society/profile", controller.getSocietyProfile);

router.get("/getSocietyAdminProfile", controller.getSocietyAdminProfile);

// Notices
router.post("/publish-notice", controller.publishNotice);
router.get("/getNotices", controller.getNotices);

// Polls
router.post("/publish-poll", controller.publishPoll);
router.get("/getPolls", controller.getPolls);

// Directories
router.get("/getResidentDirectory", controller.getResidentDirectory);
router.get("/getGuardDirectory", controller.getGuardDirectory);
router.get("/getVisitorDirectory", controller.getVisitorDirectory);

// Complaints
router.get("/getComplaints", controller.getComplaints);
router.put("/complaints/:id/status", controller.markComplaintStatus);

// Profiles & Deletions
router.get("/getResident/:residentId", controller.getResident);
router.get("/getGuard/:guardId", controller.getGuard);
router.delete("/deleteResident/:residentId", controller.deleteResident);
router.delete("/deleteGuard/:guardId", controller.deleteGuard);

module.exports = router;
