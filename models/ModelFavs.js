var mongoose = require("mongoose");

let colDesign = {
    citizenemail: { type: String, required: true },
    vendoremail: { type: String, required: true }
};

var ver = { versionKey: false };
let ScheemaClass = mongoose.Schema;
let collectionObj = new ScheemaClass(colDesign, ver);
let FavsColRef = mongoose.model("FAVS", collectionObj);

module.exports = FavsColRef;