import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import Bus from "./models/Bus.js";
import buses from "./data/buses.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Delete old data
    await Bus.deleteMany();

    // Insert sample buses
    await Bus.insertMany(buses);

    console.log("✅ Sample buses inserted successfully!");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDatabase();