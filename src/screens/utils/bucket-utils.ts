import { BucketType } from "@/lib/schemas";

// Bucket deletion handler
const handleDeleteBucket = async (
  bucketId: string | null,
  adjustBuckets: any,
  setIsDeletingBucket: any,
  bucketsList: Array<BucketType>
) => {
  if (!bucketId) return;
  await fetch(`/api/buckets/${bucketId}`, { method: "DELETE" });
  setIsDeletingBucket(true);
  adjustBuckets(bucketsList.filter((b) => b._id !== bucketId));
  setTimeout(() => {
    setIsDeletingBucket(false);
  }, 2000);
  // setTasks(tasks.filter((t) => t.bucketId !== bucketId));
};

export { handleDeleteBucket };
