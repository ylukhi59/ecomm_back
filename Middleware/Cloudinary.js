const cloudinary = require("cloudinary").v2;
const fs = require("fs");
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.Cloudanary_Cloud_Name,
  api_key: process.env.Cloudanary_Api_Key,
  api_secret: process.env.Cloudanary_Api_Secret,
});

const uploadOnCloudinary = async (filePath) => {
  try {
    console.log('Uploading to Cloudinary:', filePath);

    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });

    console.log('Cloudinary upload result:', result);

    // Clean up temp file
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return result;
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    return null; // So Promise.all doesn't fail
  }
};


module.exports = uploadOnCloudinary;
