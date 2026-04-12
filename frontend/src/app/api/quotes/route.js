import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { v4 as uuidv4 } from "uuid";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.name || !body.phone || !body.suburb || !body.service) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME || "test_database");
    const quote = {
      id: uuidv4(),
      name: body.name,
      phone: body.phone,
      suburb: body.suburb,
      service: body.service,
      message: body.message || "",
      created_at: new Date().toISOString(),
    };
    await db.collection("quotes").insertOne(quote);
    const { _id, ...response } = quote;
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create quote" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME || "test_database");
    const quotes = await db.collection("quotes").find({}, { projection: { _id: 0 } }).toArray();
    return NextResponse.json(quotes);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch quotes" }, { status: 500 });
  }
}
