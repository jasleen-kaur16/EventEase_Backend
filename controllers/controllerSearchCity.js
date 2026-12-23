var VendorColRef = require("../models/ModelVendor");

function doShowCities(req, resp) {
    VendorColRef.distinct("city")
        .then((result) => {
            resp.json({
                status: true,
                msg: result
            });
        })
        .catch((err) => {
            resp.json({
                status: false,
                msg: err.message
            });
        });
}

module.exports = { doShowCities };