import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { bucketSchema, BucketType } from '@/lib/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircleIcon, Plus } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

// type BucketFormProps = {
//   onSubmit: (data: Bucket) => void;
// };





export function BucketForm({ addToBuckets, bucketsList }: { addToBuckets: any, bucketsList: Array<BucketType> }) {
  const [isCreatingBucket, setIsCreatingBucket] = useState<boolean>(false);
  const [open, setOpen] = useState(false);
  const form = useForm<BucketType>({
    resolver: zodResolver(bucketSchema),
    defaultValues: {
      name: '',
    },
  });

  const handleCreateBucket = async (bucket: BucketType) => {
    const response = await fetch('/api/buckets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bucket),
    });
    const newBucket = await response.json();
    setIsCreatingBucket(true);
    setTimeout(() => {
      setIsCreatingBucket(false);
      form.reset();
      setOpen(false);
    }, 2000);
    addToBuckets([...bucketsList, newBucket]);

  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild onClick={() => setOpen(true)}>
        <Button variant="outline" className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Add Bucket
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Bucket</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleCreateBucket)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bucket Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter bucket name..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={isCreatingBucket} type="submit" className="w-full">{isCreatingBucket ? <LoaderCircleIcon /> : "Create Bucket"}</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}