// Connection to the database

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "toDoDB" });
    // Ensure collection indexes match current schema definitions
    try {
      const { default: Task } = await import('../schemas/tasksModels.js');
      await Task.syncIndexes();
    } catch {}
  } catch (err) {
    process.exit(1); 
  }
};

export default connectDB;
