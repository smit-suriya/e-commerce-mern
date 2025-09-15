import mongoose from "mongoose";
import { DB_NAME } from "../Constants.js";

const connectDb = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    // const connectionInstance = await mongoose.connect(
    //   `${process.env.MONGODB_URI_ONLINE}/${DB_NAME}`
    // );
    console.log(
      `\n MongoDB connected :: DB Host :: ${connectionInstance.connection.host}`
    );
    // console.log(`${process.env.MONGODB_URI_ONLINE}/${DB_NAME}`);
  } catch (error) {
    console.log("MongoDB connection error: ", error);
    process.exit(1);
  }
};

export default connectDb;
