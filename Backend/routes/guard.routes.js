const express = require("express");
const router = express.Router();
const guardController = require("../controllers/guard.controller");

router.post("/joinSociety", guardController.joinSociety);
router.put("/checkInVisitor", guardController.checkInVisitor);
router.get("/getResidents", guardController.getResidentDirectory);
router.get("/getVisitors", guardController.getVisitorDirectory);

module.exports = router;
