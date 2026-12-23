var express = require("express");
var cors = require("cors");


var vendorRouter = require("./routers/routerVendor");
var citizenRouter = require("./routers/routerCitizen");
var searchCityRouter = require("./routers/routerSearchCity");
var searchEventRouter = require("./routers/routerSearchEvent");
var favsRouter = require("./routers/routerFavs");
var ratingRouter = require("./routers/routerRating");
var signupRouter = require("./routers/routerSignup");

var { doMongooseConnection } = require("./config/mongooseConnect");

let app = express();

var fileuploader = require("express-fileupload");

app.use(fileuploader());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

require("dotenv").config();

doMongooseConnection();


app.use("/vendor", vendorRouter);
app.use("/citizen", citizenRouter);
app.use("/search-city", searchCityRouter);
app.use("/search-events",searchEventRouter);
app.use("/favs", favsRouter);
app.use("/ratings", ratingRouter);
app.use("/user", signupRouter);


app.listen(2002, function () {
    console.log("Server Started on port 2002");
});