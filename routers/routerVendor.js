
var express = require("express");

var {
    doSave,
    doUpdate,
    doFind
} = require("../controllers/controllerVendor");

var auth = require("../middleware/auth");

let router = express.Router();

router.post("/save", doSave);
router.post("/update", auth, doUpdate);
router.get("/fetch", auth, doFind);

module.exports = router;
