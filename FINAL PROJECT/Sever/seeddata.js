import mongoose from "mongoose";
import Teacher from "./models/Teacher.js";
import User from "./models/User.js";
import TeacherPosition from "./models/TeacherPosition.js";

const MONGO_URI = "mongodb://localhost:27017/test";

function randomPhone() {
  return "09" + Math.floor(10000000 + Math.random() * 90000000);
}

async function seed() {
  await mongoose.connect(MONGO_URI);

  console.log("Connected to MongoDB");

  await Teacher.deleteMany();
  await User.deleteMany();
  await TeacherPosition.deleteMany();

  // Create positions
  const positions = await TeacherPosition.insertMany([
    { name: "Thực tập sinh", code: "TTS", isActive: true },
    { name: "Giáo viên bộ môn", code: "GVBM", isActive: true },
    { name: "Trưởng bộ môn", code: "TBM", isActive: true },
    { name: "Phó khoa", code: "PK", isActive: true },
    { name: "Trưởng khoa", code: "TK", isActive: true },
  ]);

  console.log("Positions created");

  const users = [];
  const teachers = [];

  for (let i = 1; i <= 100; i++) {
    const user = await User.create({
      name: `Teacher ${i}`,
      email: `teacher${i}@gmail.com`,
      phoneNumber: randomPhone(),
      address: `Address ${i}`,
      role: "TEACHER",
    });

    users.push(user);

    const teacher = {
      code: `GV${String(i).padStart(3, "0")}`,
      userId: user._id,
      teacherPositions: [positions[i % positions.length]._id],
      isActive: true,
      isDeleted: false,
      degrees: [
        {
          type: "Cử nhân",
          school: "ĐH Sư phạm Hà Nội",
          major: "Công nghệ thông tin",
          year: 2010 + (i % 10),
        },
      ],
    };

    teachers.push(teacher);
  }

  await Teacher.insertMany(teachers);

  console.log("100 teachers created");

  mongoose.disconnect();
}

seed();
