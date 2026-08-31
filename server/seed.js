import mongoose from "mongoose";
import dotenv from "dotenv";
import { MongoMemoryServer } from "mongodb-memory-server";
import Country from "./models/Country.js";
import { countriesData } from "./config/seedData.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    let conn;
    try {
      console.log("Attempting connection to configured MONGO_URI...");
      conn = await mongoose.connect(
        process.env.MONGO_URI || "mongodb://127.0.0.1:27017/cosmophilera",
        { serverSelectionTimeoutMS: 3000 }
      );
    } catch (atlasErr) {
      try {
        console.warn("Configured MONGO_URI failed, trying local MongoDB (127.0.0.1:27017)...");
        conn = await mongoose.connect("mongodb://127.0.0.1:27017/cosmophilera", {
          serverSelectionTimeoutMS: 3000
        });
      } catch (localErr) {
        console.warn("Local MongoDB connection failed. Starting MongoMemoryServer...");
        const memoryServer = await MongoMemoryServer.create();
        const memoryUri = memoryServer.getUri();
        conn = await mongoose.connect(memoryUri);
      }
    }

    console.log(`Database connected for seeding: ${conn.connection.host}`);

    // Clear existing data
    await Country.deleteMany({});
    console.log("Cleared existing countries.");

    // Insert Countries
    const insertedCountries = await Country.insertMany(countriesData);
    console.log(`Successfully seeded ${insertedCountries.length} countries.`);

    console.log("Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
