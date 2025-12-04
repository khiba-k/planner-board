import mongoose from "mongoose";

export async function connectDB() {
  try {
    if (!process.env.DATABASE_URI) {
      throw new Error("Failed to connect to mongo");
    }
    console.log("Mongo: ", process.env.DATABASE_URI);
    const mongoConnect = await mongoose.connect(process.env.DATABASE_URI);
    console.log(`Connected to MongoDB ${mongoConnect.connection.host}`);
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.log(`An unknown error has been caught ${error}`);
    }
  }
}
