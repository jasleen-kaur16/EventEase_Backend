var RatingColRef = require("../models/ModelRatings");

var RatingColRef = require("../models/ModelRatings");

function doSaveRating(req, res) {

    let citizenemail = req.user.emailid;
    let vendoremail = req.body.vendoremail;
    let rating = Number(req.body.rating);

    if (!vendoremail || rating < 1 || rating > 5) {
        return res.json({
            status: false,
            msg: "Please provide a valid vendor and rating (1-5)."
        });
    }

    RatingColRef.findOne({
        citizenemail: citizenemail,
        vendoremail: vendoremail
    })
    .then((ratingObj) => {

        if (ratingObj) {
            ratingObj.rating = rating;

            return ratingObj.save()
            .then(() => {
                res.json({
                    status: true,
                    msg: "Rating updated successfully."
                });
            });
        }

        let obj = new RatingColRef({
            citizenemail: citizenemail,
            vendoremail: vendoremail,
            rating: rating
        });

        return obj.save()
        .then(() => {
            res.json({
                status: true,
                msg: "Rating saved successfully."
            });
        });

    })
    .catch((err) => {
        res.json({
            status: false,
            msg: err.message
        });
    });
}

function doShowRating(req, res) {
    RatingColRef.find({
        vendoremail: req.query.vendoremail
    })
    .then((ratings) => {
        let total = 0;

        ratings.forEach((item) => {    //ratings is an array containing all ratings given to a particular vendor.
            total += item.rating;      //forEach() loops through each rating document.
        });                            //item.rating accesses the rating of the current document.

        let average = 0;

        if (ratings.length > 0) {
            average = total / ratings.length;
        }

        res.json({
            status: true,
            msg: {
                averageRating: average,
                totalRatings: ratings.length
            }
        });
    })
    .catch((err) => {
        res.json({
            status: false,
            msg: err.message
        });
    });
}

module.exports = { doSaveRating, doShowRating };
