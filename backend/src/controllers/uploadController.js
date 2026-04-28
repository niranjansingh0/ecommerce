const asyncHandler = require("express-async-handler");
const cloudinary = require("../config/cloudinary");

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.files?.image) {
    res.status(400);
    throw new Error("Image is required");
  }

  if (!process.env.CLOUDINARY_CLOUD_NAME) {
    res.status(400);
    throw new Error("Cloudinary is not configured");
  }

  const file = req.files.image;
  const result = await cloudinary.uploader.upload(
    `data:${file.mimetype};base64,${file.data.toString("base64")}`,
    { folder: "mernmarket" }
  );

  res.status(201).json({ url: result.secure_url, publicId: result.public_id });
});

module.exports = { uploadImage };
