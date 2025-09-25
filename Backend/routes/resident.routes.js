const express = require("express");
const router = express.Router();
const residentController = require("../controllers/resident.controller");

router.post("/join", residentController.joinSociety);

router.get("/requests", residentController.getVisitorRequests);

router.put("/approve/:visitorId", residentController.approveVisitor);

router.put("/reject", residentController.rejectVisitor);

router.post("/vote/:pollId", residentController.votePoll);

router.get("/getnotices", residentController.getNotices);

module.exports = router;
