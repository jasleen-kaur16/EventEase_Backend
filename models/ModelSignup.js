var mongoose = require("mongoose");

let colDesign = {
    emailid: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    utype: {
        type: String,
        required: true,
        enum: ["Citizen", "Vendor"]
    },
    status: {
        type: Boolean,
        default: true
    }
};

var ver = { versionKey: false };
let ScheemaClass = mongoose.Schema;
let collectionObj = new ScheemaClass(colDesign, ver);

let UserColRef = mongoose.model("SignupUser", collectionObj, "users");

module.exports = UserColRef;