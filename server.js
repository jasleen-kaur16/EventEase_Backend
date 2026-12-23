var express = require("express");

var app = express();
app.listen(2005, function () {
    console.log("Server Started");
})

app.use(express.urlencoded(true)); //to convert POST data to JSON object

///================================================
var fileuploader = require("express-fileupload");
app.use(fileuploader());
var cloudinary = require("cloudinary").v2;

require('dotenv').config(); //reading .env file
var mongoose = require("mongoose");

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API,
    api_secret: process.env.CLOUD_KEY // Click 'View API Keys' above to copy your API secret
});
//-------mongoose-----------
let url = process.env.ATLAS_URL;

 const dns = require('dns');
        dns.setServers(['8.8.8.8', '8.8.4.4']);

mongoose.connect(url).then(
    () => console.log("Connect to Mongodb")).catch(
        (err) => console.log(err.message))

let colDesign = {
     emailid:{ type: String, required: true, index: true, unique: true},
     pwd: String,
     dos: {type: Date, default: Date.now},
     picurl:String
}
var ver = {
    versionKey: false, //to avoid _v field in table come by default
};
let SchemaClass = mongoose.Schema;
let collectionobj = new SchemaClass(colDesign, ver);
let UserColRef = mongoose.model("UsersCollection", collectionobj); //(name,obj)


app.post("/save-profile", async function (req, resp) {
    //File Uploading
    let msg = "File not Uploaded";
    let myUrl = "nopic.jpg";
    if (req.files != null) {
        let fileName = req.files.profilePic.name;
        let fullPath = __dirname + "/uploads/" + fileName;
        await req.files.profilePic.mv(fullPath);
        msg = "Uploaded Successfully";

        await cloudinary.uploader.upload(fullPath).then(function (picUrlResult) {
            myUrl = picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("************")
            console.log(myUrl);
        });
    }
  
 req.body.picurl=myUrl;
   let doc=new UserColRef(req.body);
   doc.save().then((res)=>resp.send(res)).catch((err)=>resp.send(err.message));
})
//---------------------------

app.post("/update-record", async function (req, resp) {
    //File Uploading
    let msg = "File not Uploaded";
    let myUrl = "nopic.jpg";
    if (req.files != null) {
        let fileName = req.files.profilePic.name;
        let fullPath = __dirname + "/uploads/" + fileName;
        await req.files.profilePic.mv(fullPath);
        msg = "Uploaded Successfully";

        await cloudinary.uploader.upload(fullPath).then(function (picUrlResult) {
            myUrl = picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("************")
            console.log(myUrl);
        });
    }
  else{
        myUrl=req.body.hdn;
    }
    
   UserColRef.fin
})
//=========================
app.post("/delete-user", function(req,resp) {
    let emailKuch = req.body.emailid;
    UserColRef.findOneAndDelete({emailid:emailKuch})
    .then((result)=>{
        if(result!=null)
            resp.json({status:true,msg:"DELETED!!"})
        else resp.json({status:true,msg:"INVALID Email!!"})
    })
    .catch((err)=>resp.json({status:false,msg:err.message}))
})

app.post("/show-all", function (req, resp) {
 UserColRef.find().then((result)=>{
                resp.json({msg:result})
            }).catch((err)=>{
                    resp.json({msg:err})
            })
})

//AJAX
app.get("/fetch-one", function (req, resp) {

    let email = req.query.emailidKuch;
    //? is called in Parameter
    mysqlCon.query("select * from profiles26 where email=?", [email], function (err, resultJSONAry) {
        if (err == null) {
            resp.send(resultJSONAry)

        }
        else
            resp.send(err.message);
    })
})
