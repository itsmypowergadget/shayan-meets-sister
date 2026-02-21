from fastapi import FastAPI, APIRouter, HTTPException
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

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ========== MODELS ==========

class RSVPCreate(BaseModel):
    name: str
    guests: int = 1
    dietary: Optional[str] = ""
    message: Optional[str] = ""

class RSVP(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    guests: int
    dietary: Optional[str] = ""
    message: Optional[str] = ""
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class WishCreate(BaseModel):
    guest_name: str
    wish: str
    predicted_date: Optional[str] = None
    suggested_name: Optional[str] = None

class Wish(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    guest_name: str
    wish: str
    predicted_date: Optional[str] = None
    suggested_name: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class BlessingCreate(BaseModel):
    name: str
    location: str
    message: str

class Blessing(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    location: str
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class FutureMessageCreate(BaseModel):
    sender_name: str
    message: str
    relationship: Optional[str] = ""

class FutureMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sender_name: str
    message: str
    relationship: Optional[str] = ""
    unlock_year: int = 2044  # Baby turns 18 in 2044 (born 2026)
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

# ========== ROUTES ==========

@api_router.get("/")
async def root():
    return {"message": "Baby Shower API - Welcome!"}

# RSVP Routes
@api_router.post("/rsvp", response_model=RSVP, status_code=201)
async def create_rsvp(input: RSVPCreate):
    rsvp_obj = RSVP(**input.model_dump())
    doc = rsvp_obj.model_dump()
    await db.rsvps.insert_one(doc)
    return rsvp_obj

@api_router.get("/rsvp", response_model=List[RSVP])
async def get_rsvps():
    rsvps = await db.rsvps.find({}, {"_id": 0}).to_list(1000)
    return rsvps

# Wishes Routes
@api_router.post("/wishes", response_model=Wish, status_code=201)
async def create_wish(input: WishCreate):
    wish_obj = Wish(**input.model_dump())
    doc = wish_obj.model_dump()
    await db.wishes.insert_one(doc)
    return wish_obj

@api_router.get("/wishes", response_model=List[Wish])
async def get_wishes():
    wishes = await db.wishes.find({}, {"_id": 0}).to_list(1000)
    return wishes

# Blessings Routes
@api_router.post("/blessings", response_model=Blessing, status_code=201)
async def create_blessing(input: BlessingCreate):
    blessing_obj = Blessing(**input.model_dump())
    doc = blessing_obj.model_dump()
    await db.blessings.insert_one(doc)
    return blessing_obj

@api_router.get("/blessings", response_model=List[Blessing])
async def get_blessings():
    blessings = await db.blessings.find({}, {"_id": 0}).to_list(1000)
    return blessings

# Future Messages Routes
@api_router.post("/future-messages", response_model=FutureMessage, status_code=201)
async def create_future_message(input: FutureMessageCreate):
    message_obj = FutureMessage(**input.model_dump())
    doc = message_obj.model_dump()
    await db.future_messages.insert_one(doc)
    return message_obj

@api_router.get("/future-messages", response_model=List[FutureMessage])
async def get_future_messages():
    messages = await db.future_messages.find({}, {"_id": 0}).to_list(1000)
    return messages

@api_router.get("/future-messages/count")
async def get_future_messages_count():
    count = await db.future_messages.count_documents({})
    return {"count": count}

# Stats endpoint
@api_router.get("/stats")
async def get_stats():
    rsvp_count = await db.rsvps.count_documents({})
    total_guests = 0
    rsvps = await db.rsvps.find({}, {"_id": 0, "guests": 1}).to_list(1000)
    for rsvp in rsvps:
        total_guests += rsvp.get("guests", 1)
    
    wishes_count = await db.wishes.count_documents({})
    blessings_count = await db.blessings.count_documents({})
    future_messages_count = await db.future_messages.count_documents({})
    
    return {
        "rsvp_count": rsvp_count,
        "total_guests": total_guests,
        "wishes_count": wishes_count,
        "blessings_count": blessings_count,
        "future_messages_count": future_messages_count
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
