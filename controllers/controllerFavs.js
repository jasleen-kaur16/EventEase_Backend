
var FavsColRef = require("../models/ModelFavs");
var VendorColRef = require("../models/ModelVendor");

function doAddFav(req, res) {

    let citizenemail = req.user.emailid;
//     console.log("JWT USER:", req.user);
// console.log("CITIZEN EMAIL:", citizenemail);
// console.log("VENDOR EMAIL:", req.body.vendoremail);
    
if (!citizenemail) {
    return res.status(401).json({
        status: false,
        msg: "Citizen email not found in login token."
    });
}

    FavsColRef.findOne({
        citizenemail: citizenemail,
        vendoremail: req.body.vendoremail
    })
    .then((fav) => {

        if (fav) {
            return res.json({
                status: false,
                msg: "Vendor is already in favourites."
            });
        }

        let obj = new FavsColRef({
            citizenemail: citizenemail,
            vendoremail: req.body.vendoremail
        });

        obj.save()
        .then(() => {
            res.json({
                status: true,
                msg: "Vendor added to favourites."
            });
        })
        .catch((err) => {
            res.json({ status: false, msg: err.message });
        });
    })
    .catch((err) => {
        res.json({ status: false, msg: err.message });
    });
}


function doShowFavs(req, res) {

    let citizenemail = req.user.emailid;

    FavsColRef.find({
        citizenemail: citizenemail
    })
    .then((favRecords) => {

        let vendorEmails = favRecords.map((item) => item.vendoremail);

        return VendorColRef.find({
            emailid: { $in: vendorEmails }
        });
    })
    .then((vendors) => {
        res.json({
            status: true,
            msg: vendors
        });
    })
    .catch((err) => {
        res.json({ status: false, msg: err.message });
    });
}


function doRemoveFav(req, res) {

    let citizenemail = req.user.emailid;

    FavsColRef.deleteOne({
        citizenemail: citizenemail,
        vendoremail: req.body.vendoremail
    })
    .then((result) => {

        if (result.deletedCount > 0) {
            res.json({
                status: true,
                msg: "Vendor removed from favourites."
            });
        } else {
            res.json({
                status: false,
                msg: "Favourite not found."
            });
        }
    })
    .catch((err) => {
        res.json({ status: false, msg: err.message });
    });
}

module.exports = { doShowFavs, doRemoveFav, doAddFav };
