var express = require("express");
var {
    doShowFavs,
    doRemoveFav,
    doAddFav
} = require("../controllers/controllerFavs");

var auth = require("../middleware/auth");

var router = express.Router();

router.get("/show-favs", auth, doShowFavs);
router.post("/add-fav", auth, doAddFav);
router.delete("/remove-fav", auth, doRemoveFav);

module.exports = router;