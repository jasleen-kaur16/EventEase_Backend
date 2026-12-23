var express = require("express");
var {doSaveRating,doShowRating} = require("../controllers/controllerRating");
var auth = require("../middleware/auth");
var router = express.Router();
router.post("/save-rating", auth, doSaveRating);

router.get("/show-rating", doShowRating);

module.exports = router;