import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { v4 as uuidv4 } from "uuid";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME || "test_database");
    const contact = {
      id: uuidv4(),
      name: body.name,
      email: body.email,
      phone: body.phone,
      message: body.message,
      created_at: new Date().toISOString(),
    };
    await db.collection("contact_requests").insertOne(contact);
    const { _id, ...response } = contact;
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create contact" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME || "test_database");
    const contacts = await db.collection("contact_requests").find({}, { projection: { _id: 0 } }).toArray();
    return NextResponse.json(contacts);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 });
  }
}
