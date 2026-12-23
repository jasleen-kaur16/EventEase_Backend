var express=require("express");

var {doLogin,doSignup,doUnregister,showall, doFind}=require("../controllers/controllerUsers");

let router=express.Router();

router.post("/do-unregister",doUnregister)
router.post("/login",doLogin)
router.post("/signup",doSignup)
router.post("/showall",showall)
router.post("/find",doFind)


module.exports=router;
