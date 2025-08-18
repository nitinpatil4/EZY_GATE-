const express = require("express");
const {
  societyCreation,
  publishNotice,
} = require("../controllers/society_admin.controller.js");

const router = express.Router();

router.post("/create-society", societyCreation);
router.post("/publish-notice", publishNotice);

module.exports = router;
