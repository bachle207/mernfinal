import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  code: {
    type: String,
    unique: true,
  },

  isActive: {
    type: Boolean,
    default: true,
  },

  isDeleted: {
    type: Boolean,
    default: false,
  },

  startDate: Date,

  endDate: Date,

  teacherPositions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TeacherPosition",
    },
  ],

  degrees: [
    {
      type: {
        type: String,
      },
      school: {
        type: String,
      },
      major: {
        type: String,
      },
      year: {
        type: String,
      },
      isGraduated: {
        type: Boolean,
        default: false,
      },
    },
  ],
});

export default mongoose.model("Teacher", teacherSchema);
