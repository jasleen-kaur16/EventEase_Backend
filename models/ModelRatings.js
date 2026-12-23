var mongoose = require("mongoose");

let colDesign = {
    citizenemail: {
        type: String,
        required: true
    },
    vendoremail: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    }
};

var ver = { versionKey: false };
let ScheemaClass = mongoose.Schema;
let collectionObj = new ScheemaClass(colDesign, ver);

collectionObj.index(
    { citizenemail: 1, vendoremail: 1 },
    { unique: true }
);

let RatingColRef = mongoose.model("Ratings", collectionObj);

module.exports = RatingColRef;