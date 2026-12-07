import { v2 as cloduinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloduinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
  secure: true,
});

export default cloduinary;
