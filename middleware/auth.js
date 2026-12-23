var jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {

    let authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            status: false,
            msg: "Token not provided. Please login."
        });
    }

    let token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            status: false,
            msg: "Invalid token format."
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {

        if (err) {
            return res.status(401).json({
                status: false,
                msg: "Invalid or expired token."
            });
        }

        req.user = decoded;

        next();
    });
}

module.exports = verifyToken;