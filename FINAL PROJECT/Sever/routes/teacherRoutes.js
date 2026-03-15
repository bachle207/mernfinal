import express from "express";

import {
  getTeachers,
  createTeacher,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
} from "../controllers/teacherController.js";

const router = express.Router();

router.get("/teachers", getTeachers);

router.post("/teachers", createTeacher);

router.get("/teachers/:id", getTeacherById);

router.put("/teachers/:id", updateTeacher);

router.delete("/teachers/:id", deleteTeacher);

export default router;
