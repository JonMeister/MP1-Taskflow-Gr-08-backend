// Connection to the database

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "toDoDB" });
    console.log("Conectado a MongoDB Atlas con Mongoose");
  } catch (err) {
    console.error("Error al conectar con MongoDB:", err);
    process.exit(1); 
  }
};

export default connectDB;
