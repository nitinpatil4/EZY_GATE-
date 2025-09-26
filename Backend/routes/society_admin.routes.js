const express = require("express");
const {
  societyCreation,
  publishNotice,
  getResidentDirectory,
  getNotices,
  publishPoll,
  getPolls,
} = require("../controllers/society_admin.controller.js");

const router = express.Router();

router.post("/create-society", societyCreation);

//Notices
router.post("/publish-notice", publishNotice);
router.get("/getNotices", getNotices);

//Polls
router.post("/publish-poll", publishPoll);
router.get("/getPolls", getPolls);
router.get("/getResidentDirectory", getResidentDirectory);

module.exports = router;
