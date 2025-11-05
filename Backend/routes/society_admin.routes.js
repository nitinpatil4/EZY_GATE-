const express = require("express");
const {
  societyCreation,
  publishNotice,
  getResidentDirectory,
  getGuardDirectory,
  getVisitorDirectory,
  getNotices,
  publishPoll,
  getPolls,
  getComplaints,
  getSocietyProfile,
} = require("../controllers/society_admin.controller.js");

const router = express.Router();

router.post("/create-society", societyCreation);
router.get("/society/profile", getSocietyProfile);

//Notices
router.post("/publish-notice", publishNotice);
router.get("/getNotices", getNotices);

//Polls
router.post("/publish-poll", publishPoll);
router.get("/getPolls", getPolls);
router.get("/getResidentDirectory", getResidentDirectory);
router.get("/getGuardDirectory", getGuardDirectory);
router.get("/getVisitorDirectory", getVisitorDirectory);

//Complaints
router.get("/getComplaints", getComplaints);

module.exports = router;
