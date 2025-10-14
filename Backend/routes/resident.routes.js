const express = require("express");
const router = express.Router();
const {
  joinSociety,
  getVisitorRequests,
  approveVisitor,
  rejectVisitor,
  getPolls,
  votePoll,
  getNotices,
  getResidentProfile,
} = require("../controllers/resident.controller");

//Profile
router.post("/join", joinSociety);
router.get("/profile", getResidentProfile);

//Visitor logs
router.get("/requests", getVisitorRequests);
router.put("/approve/:visitorId", approveVisitor);
router.put("/reject/:visitorId", rejectVisitor);

//Polls
router.post("/vote/:pollId", votePoll);
router.get("/getPolls", getPolls);

//Notices
router.get("/getnotices", getNotices);

module.exports = router;
