# SQLAlchemy Models for Supabase
import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Text, DateTime
from database import Base

def generate_uuid():
    return str(uuid.uuid4())

def utc_now():
    return datetime.now(timezone.utc)

class RSVP(Base):
    __tablename__ = 'rsvps'
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    name = Column(String(255), nullable=False, index=True)
    guests = Column(Integer, default=1)
    dietary = Column(Text, default='')
    message = Column(Text, default='')
    created_at = Column(DateTime(timezone=True), default=utc_now)

class Wish(Base):
    __tablename__ = 'wishes'
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    guest_name = Column(String(255), nullable=False, index=True)
    wish = Column(Text, nullable=False)
    predicted_date = Column(String(50), nullable=True)
    suggested_name = Column(String(255), nullable=True)
    created_at = Column(DateTime(timezone=True), default=utc_now)

class Blessing(Base):
    __tablename__ = 'blessings'
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    name = Column(String(255), nullable=False, index=True)
    location = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now)

class FutureMessage(Base):
    __tablename__ = 'future_messages'
    
    id = Column(String(36), primary_key=True, default=generate_uuid)
    sender_name = Column(String(255), nullable=False, index=True)
    message = Column(Text, nullable=False)
    relationship = Column(String(255), default='')
    unlock_year = Column(Integer, default=2044)
    created_at = Column(DateTime(timezone=True), default=utc_now)
