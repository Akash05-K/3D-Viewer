import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

export const connectDB = async () => {
  try {
    // Check if we should use MongoDB Atlas
    const mongoUri = process.env.MONGO_URI;
    
    if (mongoUri && mongoUri.includes("mongodb+srv")) {
      // Try Atlas first
      try {
        await mongoose.connect(mongoUri, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
          serverSelectionTimeoutMS: 5000,
        });
        console.log("✅ Connected to MongoDB Atlas");
        return;
      } catch (atlasError) {
        console.warn("⚠️  MongoDB Atlas unreachable, switching to local memory server...");
      }
    }

    // Use in-memory MongoDB for local development
    console.log("🚀 Starting local MongoDB Memory Server...");
    mongoServer = await MongoMemoryServer.create();
    const mongoUri_local = mongoServer.getUri();

    await mongoose.connect(mongoUri_local, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to local MongoDB Memory Server");
    console.log("📌 Note: Data will be lost when server restarts");
  } catch (error) {
    console.error("❌ MongoDB Connection Error: ", error.message);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error disconnecting from MongoDB:", error);
  }
};
