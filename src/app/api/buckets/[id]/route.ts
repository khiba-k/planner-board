import { Bucket } from "@/lib/models";
import { NextResponse } from "next/server";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    console.log("ID: ", params.id);
    await Bucket.findByIdAndDelete(new Object(params.id));
    return NextResponse.json({ message: "Bucket deleted" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete bucket" },
      { status: 500 }
    );
  }
}
