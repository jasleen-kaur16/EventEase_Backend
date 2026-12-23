var express = require("express");

var {
    doReadCard,
    doSave,
    doUpdate,
    doFind
} = require("../controllers/controllerCitizen");

var auth = require("../middleware/auth");

let router = express.Router();

router.post("/read-card", doReadCard);

router.post("/save", auth, doSave);
router.post("/update", auth, doUpdate);
router.get("/fetch", auth, doFind);

module.exports = router;