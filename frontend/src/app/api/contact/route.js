import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "contacts.json");

async function readContacts() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeContacts(contacts) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(contacts, null, 2));
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const contact = {
      id: uuidv4(),
      name: body.name,
      email: body.email,
      phone: body.phone,
      message: body.message,
      created_at: new Date().toISOString(),
    };
    const contacts = await readContacts();
    contacts.push(contact);
    await writeContacts(contacts);
    return NextResponse.json(contact, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save contact" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const contacts = await readContacts();
    return NextResponse.json(contacts);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}
