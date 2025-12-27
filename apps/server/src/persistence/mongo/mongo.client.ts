import mongoose from "mongoose";

/**
 * MongoDB connection handler
 * Used for document state & operation history
 */
export async function connectMongo(uri: string) {
  try {
    await mongoose.connect(uri, {
      autoIndex: true,
    });

    console.log("🟢 MongoDB connected");
  } catch (error) {
    console.error("🔴 MongoDB connection failed", error);
    process.exit(1); // fail fast (production-safe)
  }
}
