const { GetObjectCommand }= require("@aws-sdk/client-s3");

const { getSignedUrl }= require("@aws-sdk/s3-request-presigner");
const  s3Client = require("./s3Client");


async function generatePresignedUrl(key) {
  const command = new GetObjectCommand({
    Bucket: process.env.AWS_BUCKET,
    Key: key,
  });                                   

  const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

  console.log("Pre-signed URL:", url);
}

module.exports = generatePresignedUrl;
