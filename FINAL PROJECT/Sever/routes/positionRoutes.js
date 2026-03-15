import express from "express";

import {
  getPositions,
  createPosition,
} from "../controllers/positionController.js";

const router = express.Router();

router.get("/teacher-positions", getPositions);

router.post("/teacher-positions", createPosition);

export default router;
