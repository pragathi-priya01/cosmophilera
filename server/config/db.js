javascript;
import mongoose from "mongoose";
import Country from "../models/Country.js";
import { countriesData } from "./seedData.js";

export const seedDatabaseProgrammatically = async () => {
  try {
    console.log("Seeding MongoDB database with 35 complete countries...");
    await Country.deleteMany({});
    const seededCountries = await Country.insertMany(countriesData);
    console.log(
      `Successfully seeded ${seededCountries.length} complete countries in MongoDB.`,
    );
    return seededCountries;
  } catch (error) {
    console.error("Error seeding MongoDB database:", error.message);
    throw error;
  }
};

const connectDB = async () => {
  try {
    const dbUri = process.env.MONGO_URI;

    if (!dbUri) {
      throw new Error("MONGO_URI is not defined");
    }

    console.log("Attempting to connect to MongoDB Atlas...");

    const conn = await mongoose.connect(dbUri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    await seedDatabaseProgrammatically();
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

export default connectDB;
