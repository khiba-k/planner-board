import { connectDB } from "@/lib/db";
import { Bucket } from "@/lib/models";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    connectDB();
    const buckets = await Bucket.find().sort({ createdAt: -1 });
    return NextResponse.json(buckets);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch buckets" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log("Buckeeeet");
    const bucket = await Bucket.create(data);
    return NextResponse.json(bucket);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create bucket" },
      { status: 500 }
    );
  }
}
