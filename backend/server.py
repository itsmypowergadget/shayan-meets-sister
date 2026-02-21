from fastapi import FastAPI, APIRouter, HTTPException, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Check which database to use
USE_SUPABASE = os.environ.get('USE_SUPABASE', 'false').lower() == 'true'

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ========== PYDANTIC MODELS ==========

class RSVPCreate(BaseModel):
    name: str
    guests: int = 1
    dietary: Optional[str] = ""
    message: Optional[str] = ""

class RSVPResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    name: str
    guests: int
    dietary: Optional[str] = ""
    message: Optional[str] = ""
    created_at: datetime

class WishCreate(BaseModel):
    guest_name: str
    wish: str
    predicted_date: Optional[str] = None
    suggested_name: Optional[str] = None

class WishResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    guest_name: str
    wish: str
    predicted_date: Optional[str] = None
    suggested_name: Optional[str] = None
    created_at: datetime

class BlessingCreate(BaseModel):
    name: str
    location: str
    message: str

class BlessingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    name: str
    location: str
    message: str
    created_at: datetime

class FutureMessageCreate(BaseModel):
    sender_name: str
    message: str
    relationship: Optional[str] = ""

class FutureMessageResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    sender_name: str
    message: str
    relationship: Optional[str] = ""
    unlock_year: int
    created_at: datetime

# ========== SUPABASE SETUP ==========
if USE_SUPABASE:
    from sqlalchemy import select, func
    from sqlalchemy.ext.asyncio import AsyncSession
    from database import get_db, engine, Base
    from models import RSVP, Wish, Blessing, FutureMessage
    
    @app.on_event("startup")
    async def startup():
        # Create tables if they don't exist (for initial setup)
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logging.info("Supabase database connected and tables created")
    
    @app.on_event("shutdown")
    async def shutdown():
        await engine.dispose()

    # ========== SUPABASE ROUTES ==========
    
    @api_router.get("/")
    async def root():
        return {"message": "Baby Shower API - Supabase Edition"}

    @api_router.post("/rsvp", response_model=RSVPResponse)
    async def create_rsvp(input: RSVPCreate, db: AsyncSession = Depends(get_db)):
        rsvp = RSVP(**input.model_dump())
        db.add(rsvp)
        await db.commit()
        await db.refresh(rsvp)
        return rsvp

    @api_router.get("/rsvp", response_model=List[RSVPResponse])
    async def get_rsvps(db: AsyncSession = Depends(get_db)):
        result = await db.execute(select(RSVP).order_by(RSVP.created_at.desc()))
        return result.scalars().all()

    @api_router.post("/wishes", response_model=WishResponse)
    async def create_wish(input: WishCreate, db: AsyncSession = Depends(get_db)):
        wish = Wish(**input.model_dump())
        db.add(wish)
        await db.commit()
        await db.refresh(wish)
        return wish

    @api_router.get("/wishes", response_model=List[WishResponse])
    async def get_wishes(db: AsyncSession = Depends(get_db)):
        result = await db.execute(select(Wish).order_by(Wish.created_at.desc()))
        return result.scalars().all()

    @api_router.post("/blessings", response_model=BlessingResponse)
    async def create_blessing(input: BlessingCreate, db: AsyncSession = Depends(get_db)):
        blessing = Blessing(**input.model_dump())
        db.add(blessing)
        await db.commit()
        await db.refresh(blessing)
        return blessing

    @api_router.get("/blessings", response_model=List[BlessingResponse])
    async def get_blessings(db: AsyncSession = Depends(get_db)):
        result = await db.execute(select(Blessing).order_by(Blessing.created_at.desc()))
        return result.scalars().all()

    @api_router.post("/future-messages", response_model=FutureMessageResponse)
    async def create_future_message(input: FutureMessageCreate, db: AsyncSession = Depends(get_db)):
        message = FutureMessage(**input.model_dump())
        db.add(message)
        await db.commit()
        await db.refresh(message)
        return message

    @api_router.get("/future-messages", response_model=List[FutureMessageResponse])
    async def get_future_messages(db: AsyncSession = Depends(get_db)):
        result = await db.execute(select(FutureMessage).order_by(FutureMessage.created_at.desc()))
        return result.scalars().all()

    @api_router.get("/future-messages/count")
    async def get_future_messages_count(db: AsyncSession = Depends(get_db)):
        result = await db.execute(select(func.count(FutureMessage.id)))
        count = result.scalar()
        return {"count": count}

    @api_router.get("/stats")
    async def get_stats(db: AsyncSession = Depends(get_db)):
        rsvp_result = await db.execute(select(func.count(RSVP.id)))
        rsvp_count = rsvp_result.scalar()
        
        guests_result = await db.execute(select(func.sum(RSVP.guests)))
        total_guests = guests_result.scalar() or 0
        
        wishes_result = await db.execute(select(func.count(Wish.id)))
        wishes_count = wishes_result.scalar()
        
        blessings_result = await db.execute(select(func.count(Blessing.id)))
        blessings_count = blessings_result.scalar()
        
        messages_result = await db.execute(select(func.count(FutureMessage.id)))
        future_messages_count = messages_result.scalar()
        
        return {
            "rsvp_count": rsvp_count,
            "total_guests": total_guests,
            "wishes_count": wishes_count,
            "blessings_count": blessings_count,
            "future_messages_count": future_messages_count
        }

else:
    # ========== MONGODB SETUP (BACKUP) ==========
    from motor.motor_asyncio import AsyncIOMotorClient
    
    mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ.get('DB_NAME', 'test_database')]

    # MongoDB response models (without from_attributes)
    class MongoRSVP(BaseModel):
        model_config = ConfigDict(extra="ignore")
        id: str = Field(default_factory=lambda: str(uuid.uuid4()))
        name: str
        guests: int
        dietary: Optional[str] = ""
        message: Optional[str] = ""
        created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    class MongoWish(BaseModel):
        model_config = ConfigDict(extra="ignore")
        id: str = Field(default_factory=lambda: str(uuid.uuid4()))
        guest_name: str
        wish: str
        predicted_date: Optional[str] = None
        suggested_name: Optional[str] = None
        created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    class MongoBlessing(BaseModel):
        model_config = ConfigDict(extra="ignore")
        id: str = Field(default_factory=lambda: str(uuid.uuid4()))
        name: str
        location: str
        message: str
        created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    class MongoFutureMessage(BaseModel):
        model_config = ConfigDict(extra="ignore")
        id: str = Field(default_factory=lambda: str(uuid.uuid4()))
        sender_name: str
        message: str
        relationship: Optional[str] = ""
        unlock_year: int = 2044
        created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    @api_router.get("/")
    async def root():
        return {"message": "Baby Shower API - MongoDB Edition"}

    @api_router.post("/rsvp", response_model=MongoRSVP)
    async def create_rsvp(input: RSVPCreate):
        rsvp_obj = MongoRSVP(**input.model_dump())
        doc = rsvp_obj.model_dump()
        await db.rsvps.insert_one(doc)
        return rsvp_obj

    @api_router.get("/rsvp", response_model=List[MongoRSVP])
    async def get_rsvps():
        rsvps = await db.rsvps.find({}, {"_id": 0}).to_list(1000)
        return rsvps

    @api_router.post("/wishes", response_model=MongoWish)
    async def create_wish(input: WishCreate):
        wish_obj = MongoWish(**input.model_dump())
        doc = wish_obj.model_dump()
        await db.wishes.insert_one(doc)
        return wish_obj

    @api_router.get("/wishes", response_model=List[MongoWish])
    async def get_wishes():
        wishes = await db.wishes.find({}, {"_id": 0}).to_list(1000)
        return wishes

    @api_router.post("/blessings", response_model=MongoBlessing)
    async def create_blessing(input: BlessingCreate):
        blessing_obj = MongoBlessing(**input.model_dump())
        doc = blessing_obj.model_dump()
        await db.blessings.insert_one(doc)
        return blessing_obj

    @api_router.get("/blessings", response_model=List[MongoBlessing])
    async def get_blessings():
        blessings = await db.blessings.find({}, {"_id": 0}).to_list(1000)
        return blessings

    @api_router.post("/future-messages", response_model=MongoFutureMessage)
    async def create_future_message(input: FutureMessageCreate):
        message_obj = MongoFutureMessage(**input.model_dump())
        doc = message_obj.model_dump()
        await db.future_messages.insert_one(doc)
        return message_obj

    @api_router.get("/future-messages", response_model=List[MongoFutureMessage])
    async def get_future_messages():
        messages = await db.future_messages.find({}, {"_id": 0}).to_list(1000)
        return messages

    @api_router.get("/future-messages/count")
    async def get_future_messages_count():
        count = await db.future_messages.count_documents({})
        return {"count": count}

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

    @app.on_event("shutdown")
    async def shutdown_db_client():
        client.close()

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
