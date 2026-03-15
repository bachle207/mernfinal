import Teacher from "../models/Teacher.js";
import User from "../models/User.js";

function generateCode() {
  return "GV" + Math.floor(100000 + Math.random() * 900000);
}

export const getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const teachers = await Teacher.find({ isDeleted: false })
      .populate("userId")
      .populate("teacherPositions")
      .skip(skip)
      .limit(limit);

    const total = await Teacher.countDocuments({ isDeleted: false });

    res.json({
      data: teachers,
      total: total,
      page: page,
      limit: limit,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTeacher = async (req, res) => {
  try {
    const { user, teacherPositions, degrees } = req.body;

    if (!user) {
      return res.status(400).json({
        message: "Thiếu thông tin người dùng",
      });
    }
    const emailExist = await User.findOne({ email: user.email });

    if (emailExist) {
      return res.status(400).json({
        message: "Email đã tồn tại",
      });
    }

    const phoneExist = await User.findOne({ phoneNumber: user.phoneNumber });

    if (phoneExist) {
      return res.status(400).json({
        message: "Số điện thoại đã tồn tại",
      });
    }

    const cccdExist = await User.findOne({ cccd: user.cccd });

    if (cccdExist) {
      return res.status(400).json({
        message: "CCCD đã tồn tại",
      });
    }

    const newUser = await User.create({
      name: user.name,
      email: user.email,
      phoneNumber: user.phoneNumber,
      address: user.address,
      dob: user.dob,
      cccd: user.cccd,
      role: "TEACHER",
    });

    const teacher = await Teacher.create({
      userId: newUser._id,
      code: generateCode(),
      teacherPositions: teacherPositions || [],
      degrees: degrees || [],
      isActive: true,
      isDeleted: false,
    });

    res.status(201).json(teacher);
  } catch (error) {
    console.error("CREATE TEACHER ERROR:", error);

    res.status(500).json({
      message: "Lỗi server",
    });
  }
};

export const getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate("userId")
      .populate("teacherPositions");

    if (!teacher) {
      return res.status(404).json({
        message: "Không tìm thấy giáo viên",
      });
    }

    res.json(teacher);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Lỗi server",
    });
  }
};

export const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    teacher.isDeleted = true;

    await teacher.save();

    res.json({
      message: "Teacher deleted",
    });
  } catch (error) {
    console.error("DELETE TEACHER ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};
export const updateTeacher = async (req, res) => {
  try {
    const { user, teacherPositions, degrees } = req.body;

    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        message: "Không tìm thấy giáo viên",
      });
    }

    /* update user */
    if (user) {
      const updateData = {};

      if (user.name) updateData.name = user.name;
      if (user.email) updateData.email = user.email;
      if (user.phoneNumber) updateData.phoneNumber = user.phoneNumber;
      if (user.address) updateData.address = user.address;
      if (user.dob) updateData.dob = user.dob;
      if (user.cccd) updateData.cccd = user.cccd;

      await User.findByIdAndUpdate(teacher.userId, updateData);
    }

    /* update teacher */
    if (teacherPositions) teacher.teacherPositions = teacherPositions;
    if (degrees) teacher.degrees = degrees;

    await teacher.save();

    res.json({
      message: "Cập nhật thành công",
    });
  } catch (error) {
    console.error("UPDATE TEACHER ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};
