
var VendorColRef = require("../models/ModelVendor");
var { getCloudinaryObject } = require("../config/configCloud");

let cloudinary = getCloudinaryObject();
var path = require("path");

async function doSave(req, resp)
{
    console.log("Vendor save request received");
    console.log("Body:", req.body);
    console.log("Files:", req.files);

    let shopUrl = "";
    let certUrl = "";

    if (req.files != null)
    {
        if (req.files.shoppic != null)
        {
            let fileName = req.files.shoppic.name;
            let fullPath = path.join(__dirname, "..", "uploads", fileName);

            await req.files.shoppic.mv(fullPath);
            console.log("Shop picture uploaded successfully");

            await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
            {
                shopUrl = picUrlResult.secure_url;
                console.log(shopUrl);
            });
        }

        if (req.files.certpic != null)
        {
            let fileName = req.files.certpic.name;
            let fullPath = path.join(__dirname, "..", "uploads", fileName);

            await req.files.certpic.mv(fullPath);
            console.log("Certificate uploaded successfully");

            await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
            {
                certUrl = picUrlResult.secure_url;   //secure_url uses HTTPS, while url uses HTTP. HTTPS is encrypted and more secure.
                console.log(certUrl);
            });
        }
    }

    req.body.shoppicurl = shopUrl;
    req.body.certpicurl = certUrl;

    if (typeof req.body.selcate === "string")
    {
        req.body.selcate = req.body.selcate.split(",");
    }

    let doc = new VendorColRef(req.body);

    doc.save().then((result) =>
    {
        console.log(result);

        resp.json({
            status: true,
            msg: "Vendor Record Saved Successfully"
        });
    }).catch((err) =>
    {
        console.log(err);

        resp.json({
            status: false,
            msg: err.message
        });
    });
}

async function doUpdate(req, resp)
{
    let shopUrl = "";
    let certUrl = "";

    if (req.files != null)
    {
        if (req.files.shoppic != null)
        {
            let fileName = req.files.shoppic.name;
            let fullPath = path.join(__dirname, "..", "uploads", fileName);

            await req.files.shoppic.mv(fullPath);

            await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
            {
                shopUrl = picUrlResult.secure_url;
            });
        }

        if (req.files.certpic != null)
        {
            let fileName = req.files.certpic.name;
            let fullPath = path.join(__dirname, "..", "uploads", fileName);

            await req.files.certpic.mv(fullPath);

            await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
            {
                certUrl = picUrlResult.secure_url;
            });
        }
    }

    let updateData = { ...req.body };
    delete updateData.emailid;

    if (shopUrl !== "")
        updateData.shoppicurl = shopUrl;

    if (certUrl !== "")
        updateData.certpicurl = certUrl;

    if (typeof updateData.selcate === "string")
    {
        updateData.selcate = updateData.selcate.split(",");
    }

    VendorColRef.findOneAndUpdate(
        { emailid: req.user.emailid },
        { $set: updateData },
        { new: true }
    ).then((result) =>
    {
        if (result != null)
        {
            resp.json({
                status: true,
                msg: "Vendor Record Updated Successfully"
            });
        }
        else
        {
            resp.json({
                status: false,
                msg: "Vendor Record Not Found"
            });
        }
    }).catch((err) =>
    {
        console.log(err);

        resp.json({
            status: false,
            msg: err.message
        });
    });
}

    function doFind(req, resp)
{
    let eid = req.user.emailid;

    console.log("Searching vendor email:", eid);

    VendorColRef.findOne({ emailid: eid }).then((result) =>
    {
        if (result != null)
        {
            resp.json({
                status: true,
                msg: result
            });
        }
        else
        {
            resp.json({
                status: false,
                msg: "Vendor Record Not Found"
            });
        }
    }).catch((err) =>
    {
        console.log(err);

        resp.json({
            status: false,
            msg: err.message
        });
    });
}


module.exports = { doSave, doUpdate, doFind };
