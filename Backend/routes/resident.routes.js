const express = require("express");
const router = express.Router();
const {
  joinSociety,
  getVisitorRequests,
  approveVisitor,
  rejectVisitor,
  votePoll,
  getNotices,
} = require("../controllers/resident.controller");

router.post("/join", joinSociety);
router.get("/requests", getVisitorRequests);
router.put("/approve/:visitorId", approveVisitor);
router.put("/reject", rejectVisitor);
router.post("/vote/:pollId", votePoll);
router.get("/getnotices", getNotices);

module.exports = router;
