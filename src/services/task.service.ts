import { prisma } from "../config/prisma.js";
import type { Prisma } from "../generated/prisma/client.js";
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
export const getAllTasks = async (
  userId: string,
  options: {
    page: number;
    limit: number;
    search?: string;
    completed?: boolean;
    sortBy: "createdAt" | "title";
    order: "asc" | "desc";
  }
) => {
  const { page, limit, search, completed, sortBy, order } = options;

  const where: Prisma.TaskWhereInput = {
    userId,
    ...(completed !== undefined && { completed }),
    ...(search && {
      title: {
        contains: search,
        mode: "insensitive"
      }
    })
  };

  const [tasks, totalTasks] = await Promise.all([
    prisma.task.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        [sortBy]: order
      }
    }),

    prisma.task.count({ where })
  ]);

  return {
    tasks,
    pagination: {
      currentPage: page,
      limit,
      totalTasks,
      totalPages: Math.ceil(totalTasks / limit)
    }
  };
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