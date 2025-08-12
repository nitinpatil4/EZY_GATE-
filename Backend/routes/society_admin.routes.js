const express = require("express");
const {
  societyCreation,
} = require("../controllers/society_admin.controller.js");

const router = express.Router();

router.post("/create-society", societyCreation);

module.exports = router;
