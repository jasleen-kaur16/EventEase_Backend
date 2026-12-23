
var UserColRef = require("../models/ModelSignup");
var bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");

function doSignup(req, res) {

    let { emailid, password, utype } = req.body;

    if (!emailid || !password || !utype) {
        return res.json({
            status: false,
            msg: "Please fill all the fields."
        });
    }

    if (!["Citizen", "Vendor"].includes(utype)) {
        return res.json({
            status: false,
            msg: "Invalid user type."
        });
    }

    UserColRef.findOne({ emailid: emailid })
    .then((userObj) => {

        if (userObj) {
            return res.json({
                status: false,
                msg: "Email ID already registered."
            });
        }

        bcrypt.hash(password, 10)
        .then((encryptedPassword) => {

            let obj = new UserColRef({
                emailid: emailid,
                password: encryptedPassword,
                utype: utype
            });

            obj.save()
            .then(() => {

                let token = jwt.sign(
                    {
                        emailid: obj.emailid,
                        utype: obj.utype
                    },
                    process.env.JWT_SECRET,
                    {
                        expiresIn: "1d"
                    }
                );

                res.json({
                    status: true,
                    msg: "Signup successful!",
                    token: token,
                    user: {
                        emailid: obj.emailid,
                        utype: obj.utype
                    }
                });

            })
            .catch((err) => {
                res.json({
                    status: false,
                    msg: err.message
                });
            });

        })
        .catch((err) => {
            res.json({
                status: false,
                msg: err.message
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


function doLogin(req, res) {

    let { emailid, password } = req.body;

    if (!emailid || !password) {
        return res.json({
            status: false,
            msg: "Please fill all the fields."
        });
    }

    UserColRef.findOne({ emailid: emailid })
    .then((userObj) => {

        if (!userObj) {
            return res.json({
                status: false,
                msg: "Email ID is not registered."
            });
        }

        bcrypt.compare(password, userObj.password)
        .then((isMatch) => {

            if (!isMatch) {
                return res.json({
                    status: false,
                    msg: "Incorrect password."
                });
            }

            let token = jwt.sign(
                {
                    emailid: userObj.emailid,
                    utype: userObj.utype
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1d"
                }
            );

            res.json({
                status: true,
                msg: "Login successful!",
                token: token,
                user: {
                    emailid: userObj.emailid,
                    utype: userObj.utype
                }
            });

        })
        .catch((err) => {
            res.json({
                status: false,
                msg: err.message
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

module.exports = { doSignup, doLogin };
