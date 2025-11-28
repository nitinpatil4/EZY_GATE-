const express = require("express");
const router = express.Router();

const controller = require("../controllers/resident");

// Profile
router.get("/getSocieties", controller.getSocieties);
router.post("/join", controller.joinSociety);
router.post("/wings", controller.getWings);
router.get("/profile", controller.getResidentProfile);
router.put("/profile", controller.updateResidentProfile);

// Visitor logs
router.get("/requests", controller.getVisitorRequests);
router.put("/approve/:visitorId", controller.approveVisitor);
router.put("/reject/:visitorId", controller.rejectVisitor);

// Polls
router.post("/vote/:pollId", controller.votePoll);
router.get("/getPolls", controller.getPolls);

// Notices
router.get("/getnotices", controller.getNotices);

// Complaints
router.post("/requestComplaint", controller.createComplaint);
router.get("/getComplaints", controller.getComplaints);

module.exports = router;
