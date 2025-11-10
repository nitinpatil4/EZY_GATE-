const express = require("express");
const router = express.Router();
// const multer = require("multer");
const {
  getSocieties,
  joinSociety,
  getVisitorRequests,
  approveVisitor,
  rejectVisitor,
  getPolls,
  votePoll,
  getNotices,
  getResidentProfile,
  createComplaint,
  getComplaints,
} = require("../controllers/resident.controller");

//Profile
router.get("/getSocieties", getSocieties);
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

//Complaints
// const upload = multer({ dest: "uploads/" });
// router.post("/requestComplaint", upload.array("images", 3), createComplaint);
// router.post("/", upload.array("images", 3), createComplaint);
router.post("/requestComplaint", createComplaint); // simple version without multer
router.get("/getComplaints", getComplaints);
module.exports = router;
