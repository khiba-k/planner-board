import mongoose from "mongoose";
import type { BucketType, TaskType } from "./schemas";

const taskSchema = new mongoose.Schema<TaskType>(
  {
    title: { type: String, required: true },
    description: String,
    completed: { type: Boolean, required: true, default: false },
    completedAt: { type: Date, default: null },
    bucketId: { type: String, required: true, ref: "Bucket" },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const bucketSchema = new mongoose.Schema<BucketType>({
  name: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Task =
  mongoose.models.Task || mongoose.model<TaskType>("Task", taskSchema);
export const Bucket =
  mongoose.models.Bucket || mongoose.model<BucketType>("Bucket", bucketSchema);
