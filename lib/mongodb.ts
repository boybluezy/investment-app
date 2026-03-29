import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) throw new Error("Add MONGODB_URI to .env");

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  await mongoose.connect(MONGODB_URI);
  isConnected = true;
};