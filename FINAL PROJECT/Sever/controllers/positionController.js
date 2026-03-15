import TeacherPosition from "../models/TeacherPosition.js";

export const getPositions = async (req, res) => {
  const positions = await TeacherPosition.find({
    isDeleted: false,
  });

  res.json(positions);
};

export const createPosition = async (req, res) => {
  const position = await TeacherPosition.create(req.body);

  res.json(position);
};
