const express = require("express");
const router = express.Router();
const controller = require("../controllers/guard");

router.get("/getSocieties", controller.getSocieties);
router.post("/joinSociety", controller.joinSociety);
router.put("/checkInVisitor", controller.checkInVisitor);
router.get("/getResidents", controller.getResidentDirectory);
router.get("/getVisitors", controller.getVisitorDirectory);
router.get("/getGuardProfile", controller.getGuardProfile);

module.exports = router;
