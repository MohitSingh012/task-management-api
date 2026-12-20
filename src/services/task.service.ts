import { prisma } from "../config/prisma.js";
import type {
  CreateTaskInput,
  UpdateTaskInput
} from "../types/task.schema.js";

export const createTask = async (
  data: CreateTaskInput,
  userId: string
) => {
  return await prisma.task.create({
    data: {
      ...data,
      userId
    }
  });
};

export const getAllTasks = async (userId: string) => {
  return await prisma.task.findMany({
    where: {
      userId
    },
    orderBy: {
      createdAt: "desc"
    }
  });
};

export const getTaskById = async (
  taskId: string,
  userId: string
) => {
  return await prisma.task.findFirst({
    where: {
      id: taskId,
      userId
    }
  });
};
export const updateTask = async (
  taskId: string,
  userId: string,
  data: UpdateTaskInput
) => {
  const result = await prisma.task.updateMany({
    where: {
      id: taskId,
      userId
    },
    data
  });

  if (result.count === 0) {
    return null;
  }

  return await getTaskById(taskId, userId);
};
export const deleteTask = async (
  taskId: string,
  userId: string
) => {
  const result = await prisma.task.deleteMany({
    where: {
      id: taskId,
      userId
    }
  });

  return result.count > 0;
};