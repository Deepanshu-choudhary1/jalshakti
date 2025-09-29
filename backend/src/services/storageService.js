// src/services/storageService.js
import AWS from "aws-sdk";
import multer from "multer";

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: process.env.AWS_REGION,
});

export const upload = multer({ storage: multer.memoryStorage() });

export const uploadMedia = async (file) => {
  const params = {
    Bucket: process.env.AWS_BUCKET,
    Key: `${Date.now()}_${file.originalname}`,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: "public-read",
  };

  const data = await s3.upload(params).promise();
  return data.Location; // Public URL
};
