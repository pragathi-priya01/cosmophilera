import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import User from "../models/User.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, "../.env")
});

console.log("MONGO_URI is:", process.env.MONGO_URI);

try {
  const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cosmophilera');
  console.log(`Connected: ${conn.connection.host}`);
  const users = await User.find({});
  console.log(`Found ${users.length} users:`, users);
  process.exit(0);
} catch (e) {
  console.error("Connection failed:", e);
  process.exit(1);
}
