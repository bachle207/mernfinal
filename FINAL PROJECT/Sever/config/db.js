import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://lexuanbach2203_db_user:R2yhBOiTbym4D1FC@nodejs.ifymaiy.mongodb.net/?appName=nodejs",
    );

    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default connectDB;
