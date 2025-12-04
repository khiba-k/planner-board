import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BucketType, TaskType } from '@/lib/schemas';
import { TaskCard } from '@/screens/Task/task-card';
import { TaskForm } from '@/screens/Task/task-form';
import { LoaderCircleIcon, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { handleDeleteBucket } from '../utils/bucket-utils';

type BucketColumnProps = {
  // bucket: BucketType;
  // tasks: Task[];
  // onCreateTask: (task: Task) => void;
  // onCompleteTask: (taskId: string, completed: boolean) => void;
};

export function BucketColumn({
  bucket,
  adjustBuckets,
  bucketsList,
  taskList,
}: {
  bucket: BucketType;
  adjustBuckets: (buckets: Array<BucketType>) => void;
  bucketsList: Array<BucketType>;
  taskList: Array<TaskType>;
}) {
  const [isDeletingBucket, setIsDeletingBucket] = useState(false);
  const [tasks, setTasks] = useState(taskList); // Assuming tasks are fetched from an API or passed as props


  const incompleteTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);



  return (
    <Card className="min-w-[300px] w-[350px] min-h-[200px] border-none shadow-none ">
      <CardHeader className='flex items-center justify-between'>
        <CardTitle>{bucket.name}</CardTitle>
        <Button disabled={isDeletingBucket} className='w-7 h-7' onClick={() => handleDeleteBucket(
          bucket._id ? bucket._id : null, adjustBuckets, setIsDeletingBucket, bucketsList
        )}>{isDeletingBucket ? <LoaderCircleIcon /> : <Trash2 />}</Button>
      </CardHeader>
      <CardContent>
        <TaskForm bucketId={bucket._id} tasks={tasks} setTasks={setTasks} />
        <div className="mt-4 space-y-4">
          <div>
            {(incompleteTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
              // onComplete={onCompleteTask}
              />
            )))}
          </div>
          {/* {completedTasks.length > 0 && (
            <>
              <Separator />
              <div>
                <h4 className="mb-4 text-sm font-medium text-muted-foreground">
                  Completed ({completedTasks.length})
                </h4>
                {completedTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={onCompleteTask}
                  />
                ))}
              </div>
            </>
          )} */}
        </div>
      </CardContent>
    </Card>
  );
}