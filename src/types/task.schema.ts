import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),

  completed: z.boolean().default(false)
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = createTaskSchema
  .partial()
  .extend({
    description: z.string().max(500).nullable().optional()
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required to update a task"
    }
  );

export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

export const getTasksQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  search: z.string().trim().optional(),

  completed: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),

  sortBy: z.enum(["createdAt", "title"]).default("createdAt"),

  order: z.enum(["asc", "desc"]).default("desc")
});

export type GetTasksQuery = z.infer<typeof getTasksQuerySchema>;