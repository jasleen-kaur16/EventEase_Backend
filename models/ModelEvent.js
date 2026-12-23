var mongoose = require("mongoose");

let colDesign = {
    event: { type: String, required: true, unique: true },
    services: [String]
};

var ver = {
    versionKey: false
};

let ScheemaClass = mongoose.Schema;
let collectionObj = new ScheemaClass(colDesign, ver);

let EventColRef = mongoose.model("Events", collectionObj, "events");

module.exports = EventColRef;