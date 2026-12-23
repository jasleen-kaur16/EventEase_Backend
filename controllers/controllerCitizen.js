
var CitizenColRef = require("../models/ModelCitizen");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash"
});


// Read Aadhaar details using GenAI
async function readAadhaarDetails(frontPic, backPic) {
    const myprompt = `
Read the text from both Aadhaar card images.

Return ONLY valid JSON with these exact keys:
{
    "acardno": "",
    "name": "",
    "gender": "",
    "dob": "",
    "address": "",
    "city": ""
}

Instructions:
- Read the front and back images together.
- Extract only information actually visible on the card.
- Do not guess missing information.
- If a field is not readable, return an empty string.
- Keep the Aadhaar number as text.
- Return JSON only, without markdown or explanations.
`;

    const result = await model.generateContent([
        {
            inlineData: {
                data: frontPic.data.toString("base64"),
                mimeType: frontPic.mimetype
            }
        },
        {
            inlineData: {
                data: backPic.data.toString("base64"),
                mimeType: backPic.mimetype
            }
        },
        myprompt
    ]);

    const responseText = result.response.text();
    console.log("Gemini response:", responseText);

    const cleaned = responseText
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

    const jsonData = JSON.parse(cleaned);

    return jsonData;
}


// Read Aadhaar images and return extracted details
async function doReadCard(req, resp) {
    try {
        if (!req.files ||
            !req.files.frontpic ||
            !req.files.backpic) {
            return resp.json({
                status: false,
                msg: "Please upload both front and back images."
            });
        }

        let frontPic = req.files.frontpic;
        let backPic = req.files.backpic;

        if (
            !frontPic.mimetype.startsWith("image/") ||
            !backPic.mimetype.startsWith("image/")
        ) {
            return resp.json({
                status: false,
                msg: "Please upload valid image files."
            });
        }

        let jsonResultFromAi = await readAadhaarDetails(frontPic,backPic);

        resp.json({
            status: true,
            msg: jsonResultFromAi
        });

    } catch (err) {
        console.log("Aadhaar AI Error:", err.message);

        resp.status(500).json({
            status: false,
            msg: "Unable to read Aadhaar details."
        });
    }
}


// Save citizen details
function doSave(req, resp) {

    if (req.user.utype !== "Citizen") {
        return resp.status(403).json({
            status: false,
            msg: "Only citizens can save citizen details."
        });
    }

    let citizenData = {
        ...req.body,
        emailid: req.user.emailid
    };

    let doc = new CitizenColRef(citizenData);

    doc.save()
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


// Update citizen details using logged-in user's email
function doUpdate(req, resp) {

    if (req.user.utype !== "Citizen") {
        return resp.status(403).json({
            status: false,
            msg: "Only citizens can update citizen details."
        });
    }

    let eid = req.user.emailid;

    let updateData = { ...req.body };

    // Do not allow email ID to be changed through the request
    delete updateData.emailid;

    CitizenColRef.findOneAndUpdate(
        { emailid: eid },
        { $set: updateData },
        { new: true, runValidators: true }
    )
        .then((result) => {
            if (!result) {
                return resp.json({
                    status: false,
                    msg: "Citizen not found."
                });
            }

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


// Fetch citizen details using logged-in user's email
function doFind(req, resp) {

    if (req.user.utype !== "Citizen") {
        return resp.status(403).json({
            status: false,
            msg: "Only citizens can access citizen details."
        });
    }

    let eid = req.user.emailid;

    CitizenColRef.findOne({ emailid: eid })
        .then((result) => {
            if (!result) {
                return resp.json({
                    status: false,
                    msg: "Citizen not found."
                });
            }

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

module.exports = { doReadCard, doSave,doUpdate, doFind};
