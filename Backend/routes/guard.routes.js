const express = require("express");
const router = express.Router();
const guardController = require("../controllers/guard.controller");

router.post("/joinSociety", guardController.joinSociety);
router.put("/checkInVisitor", guardController.checkInVisitor);

module.exports = router;
