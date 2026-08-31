import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import Country from '../models/Country.js';
import { countriesData } from './seedData.js';

let mongoServer = null;

export const seedDatabaseProgrammatically = async () => {
  try {
    console.log("Seeding MongoDB database with 35 complete countries...");
    await Country.deleteMany({});
    const seededCountries = await Country.insertMany(countriesData);
    console.log(`Successfully seeded ${seededCountries.length} complete countries in MongoDB.`);
    return seededCountries;
  } catch (error) {
    console.error("Error seeding MongoDB database:", error.message);
    throw error;
  }
};

const connectDB = async () => {
  try {
    const dbUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cosmophilera';
    console.log(`Attempting to connect to configured MongoDB...`);
    
    const conn = await mongoose.connect(dbUri, {
      serverSelectionTimeoutMS: 3000
    });
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    await seedDatabaseProgrammatically();
  } catch (error) {
    console.warn(`Connection to configured MongoDB failed: ${error.message}`);
    console.log("Starting in-memory MongoDB Server fallback...");
    
    try {
      mongoServer = await MongoMemoryServer.create();
      const memoryUri = mongoServer.getUri();
      console.log(`In-memory MongoDB Server started at: ${memoryUri}`);
      
      const conn = await mongoose.connect(memoryUri);
      console.log(`MongoDB Connected (In-Memory Fallback): ${conn.connection.host}`);
      await seedDatabaseProgrammatically();
    } catch (memError) {
      console.warn(`Could not start in-memory database: ${memError.message}. Running server in DB-free preset mode.`);
    }
  }
};

export default connectDB;
