from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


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


@api_router.get("/")
async def root():
    return {"message": "DG Air Southwest API"}


@api_router.post("/quotes", response_model=QuoteRequest)
async def create_quote(input_data: QuoteRequestCreate):
    quote = QuoteRequest(**input_data.model_dump())
    doc = quote.model_dump()
    await db.quotes.insert_one(doc)
    return quote


@api_router.get("/quotes", response_model=List[QuoteRequest])
async def get_quotes():
    quotes = await db.quotes.find({}, {"_id": 0}).to_list(1000)
    return quotes


@api_router.post("/contact", response_model=ContactRequest)
async def create_contact(input_data: ContactRequestCreate):
    contact = ContactRequest(**input_data.model_dump())
    doc = contact.model_dump()
    await db.contact_requests.insert_one(doc)
    return contact


@api_router.get("/contact", response_model=List[ContactRequest])
async def get_contacts():
    contacts = await db.contact_requests.find({}, {"_id": 0}).to_list(1000)
    return contacts


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
