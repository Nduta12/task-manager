import prisma from "../config/db.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany();

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};