import mongoose from "mongoose";

const positionSchema = new mongoose.Schema({
  name: String,

  code: {
    type: String,
    unique: true,
  },

  des: String,

  isActive: {
    type: Boolean,
    default: true,
  },

  isDeleted: {
    type: Boolean,
    default: false,
  },
});

export default mongoose.model("TeacherPosition", positionSchema);
