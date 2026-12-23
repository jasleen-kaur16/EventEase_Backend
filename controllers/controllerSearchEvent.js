var EventColRef = require("../models/ModelEvent");
var VendorColRef = require("../models/ModelVendor");

function doShowEvents(req, resp) {
    EventColRef.distinct("event")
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

function doShowServices(req, resp) {
    var eventName = req.query.event;

    EventColRef.findOne({ event: eventName })
        .then((result) => {
            if (result) {
                resp.json({
                    status: true,
                    msg: result.services
                });
            } else {
                resp.json({
                    status: false,
                    msg: []
                });
            }
        })
        .catch((err) => {
            resp.json({
                status: false,
                msg: err.message
            });
        });
}

function doSearchVendors(req, resp) {
    var { city, service } = req.query;

    VendorColRef.find({
        city: city,
        selcate: service
    })
    .then((result) => {
        resp.json({ status: true, msg: result });
    })
    .catch((err) => {
        resp.json({ status: false, msg: err.message });
    });
}

module.exports = { doShowEvents, doShowServices,doSearchVendors };