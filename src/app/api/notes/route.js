import { connectDB } from "@/lib/connectDB";
import Note from "@/models/notes";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await connectDB();
    const { title, content } = await req.json();
    const newNote = new Note({ title, content });
    await newNote.save();
    return NextResponse.json(
      { message: "Note created successfully", note: newNote },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in POST /api/notes:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const notes = await Note.find().sort({ createdAt: -1 });
    return NextResponse.json({ notes }, { status: 200 });
  } catch (error) {
    console.error("Error in GET /api/notes:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
