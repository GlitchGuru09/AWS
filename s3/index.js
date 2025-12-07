require('dotenv').config();
const {AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION, BUCKET_NAME} = process.env;
const { S3Client, GetObjectCommand, PutObjectCommand, ListObjectsCommand, DeleteBucketCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const s3Client = new S3Client({ 
    region: "ap-south-1",
    credentials: {
        accessKeyId: AWS_ACCESS_KEY_ID,
        secretAccessKey: AWS_SECRET_ACCESS_KEY
    }
});

async function getObjectUrl(key) {
    const command = new GetObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key
    });
    const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
    return url;
}

async function putObjectUrl(filename, ContentType){
    const command = new PutObjectCommand({
        Bucket: BUCKET_NAME,
        Key: `uploads/user-upload/${filename}`,
        ContentType: ContentType
    })
    const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
    return url;

}

async function listObjects(){
    const command = new ListObjectsCommand({
        Bucket: BUCKET_NAME,
        Prefix: "/"
    });
    const response = await s3Client.send(command);
    console.log(response);
}

async function deleteObject(){
    const command = new DeleteObjectCommand({
        Bucket: BUCKET_NAME,
        Key: "/uploads/user-upload/image-1765028700567.jpeg"
    });
    const response = await s3Client.send(command);
    console.log(response);
}

async function main() {
    console.log(await getObjectUrl("/uploads/user-upload/image-1765028988859.jpeg"));
    // console.log(await putObjectUrl(`image-${Date.now()}.jpeg`, "image/jpeg"));
    // await listObjects();
    // await deleteObject();
}
main();