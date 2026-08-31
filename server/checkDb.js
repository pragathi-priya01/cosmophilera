import mongoose from 'mongoose';
import User from './models/User.js';

const localUri = 'mongodb://127.0.0.1:27017/cosmophilera';

try {
  console.log("Connecting to local MongoDB...");
  const conn = await mongoose.connect(localUri);
  console.log(`Connected to local: ${conn.connection.host}`);
  const users = await User.find({});
  console.log(`Found ${users.length} users:`, users);
  process.exit(0);
} catch (e) {
  console.error("Local connection failed:", e.message);
  process.exit(1);
}
