import mongoose from "mongoose";

mongoose.set("bufferCommands", false);

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      console.error("MONGODB_URI is missing in .env file.");
      return;
    }

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000
    });

    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.error("The server will still run, but API requests will return 503.");
  }
};

mongoose.connection.on("connected", () => {
  console.log("MongoDB connected.");
});

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected.");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB error:", error.message);
});