
var express = require("express");

var {doShowEvents, doShowServices,doSearchVendors} = require("../controllers/controllerSearchEvent");

var verifyToken = require("../middleware/auth");

var router = express.Router();

router.get("/show-events", doShowEvents);
router.get("/show-services", doShowServices);
// JWT middleware runs before doSearchVendors
router.get("/vendors", verifyToken, doSearchVendors);


module.exports = router;
