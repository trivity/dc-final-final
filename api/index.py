from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
import os
from datetime import datetime, timezone

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Lazy MongoDB connection for serverless
_client = None
_db = None


def get_db():
    global _client, _db
    if _db is None:
        mongo_url = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
        db_name = os.environ.get("DB_NAME", "test_database")
        _client = AsyncIOMotorClient(mongo_url)
        _db = _client[db_name]
    return _db


# Models
class QuoteRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    suburb: str
    service: str
    message: Optional[str] = ""
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class QuoteRequestCreate(BaseModel):
    name: str
    phone: str
    suburb: str
    service: str
    message: Optional[str] = ""


class ContactRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactRequestCreate(BaseModel):
    name: str
    email: str
    phone: str
    message: str


# Routes
@app.get("/api")
async def root():
    return {"message": "DG Air Southwest API"}


@app.post("/api/quotes", response_model=QuoteRequest)
async def create_quote(input_data: QuoteRequestCreate):
    db = get_db()
    quote = QuoteRequest(**input_data.model_dump())
    doc = quote.model_dump()
    await db.quotes.insert_one(doc)
    return quote


@app.get("/api/quotes", response_model=List[QuoteRequest])
async def get_quotes():
    db = get_db()
    quotes = await db.quotes.find({}, {"_id": 0}).to_list(1000)
    return quotes


@app.post("/api/contact", response_model=ContactRequest)
async def create_contact(input_data: ContactRequestCreate):
    db = get_db()
    contact = ContactRequest(**input_data.model_dump())
    doc = contact.model_dump()
    await db.contact_requests.insert_one(doc)
    return contact


@app.get("/api/contact", response_model=List[ContactRequest])
async def get_contacts():
    db = get_db()
    contacts = await db.contact_requests.find({}, {"_id": 0}).to_list(1000)
    return contacts
