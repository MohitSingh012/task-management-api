import { ApiError } from "../utils/ApiError.js";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export async function getPracticeTask(id: string): Promise<Task> {
  // Simulate an asynchronous operation
  await Promise.resolve();

  if (id !== "101") {
    throw new ApiError(404, "Task not found");
  }

  return {
    id: 101,
    title: "Learn TypeScript",
    completed: false
  };
}