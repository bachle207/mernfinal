import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import teacherRoutes from "./routes/teacherRoutes.js";
import positionRoutes from "./routes/positionRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", teacherRoutes);
app.use("/api", positionRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
