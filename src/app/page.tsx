'use client';
import type { BucketType, TaskType } from '@/lib/schemas';
import { BucketColumn } from '@/screens/Bucket/bucket-column';
import { BucketForm } from '@/screens/Bucket/bucket-form';
import { useEffect, useState } from 'react';

export default function Home() {
  const [buckets, setBuckets] = useState<BucketType[]>([]);
  const [tasks, setTasks] = useState<TaskType[]>([]);

  useEffect(() => {
    try {
      fetchBuckets();
      fetchTasks();
    }
    catch (error) {
      console.error("Error initializing database:", error);
    }
  }, []);

  const fetchBuckets = async () => {
    const response = await fetch('/api/buckets');
    const data = await response.json();
    setBuckets(data);
  };

  const fetchTasks = async () => {
    const response = await fetch('/api/tasks');
    const data = await response.json();
    setTasks(data);
  };

  const handleCompleteTask = async (taskId: string, completed: boolean) => {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    });
    const updatedTask = await response.json();
    // setTasks(tasks.map((t) => (t.id === taskId ? updatedTask : t)));
  };

  const handleDeleteTask = async (taskId: string) => {
    await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
    // setTasks(tasks.filter((t) => t.id !== taskId));
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">Task Planner</h1>
        <div className="mb-8 max-w-xs">
          <BucketForm addToBuckets={setBuckets} bucketsList={buckets} />
        </div>
        <div className="flex gap-6 w-auto h-full overflow-x-auto pb-6">
          {buckets.length >= 1 ? (buckets.map((bucket) => (
            <BucketColumn
              key={bucket._id}
              bucket={bucket}
              adjustBuckets={setBuckets}
              bucketsList={buckets}
              taskList={tasks.filter((task) => task.bucketId === bucket._id)}
            // tasks={tasks.filter((task) => task.bucketId === bucket.id)}
            // onCreateTask={handleCreateTask}
            // onCompleteTask={handleCompleteTask}
            // onDeleteTask={handleDeleteTask}
            // onDeleteBucket={handleDeleteBucket}
            />
          ))) : "No buckets available. Please create a new bucket."}
        </div>
      </div>
    </div>
  );
}