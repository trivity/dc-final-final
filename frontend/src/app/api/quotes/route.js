import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "quotes.json");

async function readQuotes() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeQuotes(quotes) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(quotes, null, 2));
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.name || !body.phone || !body.suburb || !body.service) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const quote = {
      id: uuidv4(),
      name: body.name,
      phone: body.phone,
      suburb: body.suburb,
      service: body.service,
      message: body.message || "",
      created_at: new Date().toISOString(),
    };
    const quotes = await readQuotes();
    quotes.push(quote);
    await writeQuotes(quotes);
    return NextResponse.json(quote, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save quote" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const quotes = await readQuotes();
    return NextResponse.json(quotes);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}
