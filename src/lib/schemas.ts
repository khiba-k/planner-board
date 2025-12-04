import { z } from "zod";

export const taskSchema = z.object({
  _id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  completed: z.boolean().default(false),
  completedAt: z.date().nullable().optional(),
  bucketId: z.string(),
  createdAt: z.date().optional(),
});

export const bucketSchema = z.object({
  _id: z.string().optional(),
  name: z.string().min(1, "Bucket name is required"),
  createdAt: z.date().optional(),
});

export type TaskType = z.infer<typeof taskSchema>;
export type BucketType = z.infer<typeof bucketSchema>;
