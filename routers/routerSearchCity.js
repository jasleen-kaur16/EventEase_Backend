var express = require("express");

var { doShowCities } = require("../controllers/controllerSearchCity");

var router = express.Router();

router.get("/show-cities", doShowCities);

module.exports = router;