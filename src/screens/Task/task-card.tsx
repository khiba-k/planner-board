import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import type { TaskType } from '@/lib/schemas';


export function TaskCard({ task }: TaskType | any) {
  return (
    <Card className="flex justify-center mb-3 rounded-none h-[70px]">
      <CardHeader className="flex flex-row items-start space-x-4 p-4">
        {/* <Checkbox
          checked={task.completed}
          onCheckedChange={(checked) => onComplete(task._id!, checked as boolean)}
        /> */}
        <div className="space-y-1">
          <CardTitle className={task.completed ? 'line-through text-muted-foreground' : ''}>
            {task.title}
          </CardTitle>
          {/* {task.description && (
            <CardDescription>{task.description}</CardDescription>
          )} */}
        </div>
      </CardHeader>
    </Card>
  );
}