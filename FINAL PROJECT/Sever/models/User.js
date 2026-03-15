import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true,
  },

  phoneNumber: String,

  address: String,

  identity: String,

  dob: Date,

  isDeleted: {
    type: Boolean,
    default: false,
  },

  role: String,
});

export default mongoose.model("User", userSchema);
