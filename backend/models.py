from sqlalchemy import Column, Integer, String, Float, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    character = relationship("Character", back_populates="user", uselist=False)
    history_records = relationship("HistoryRecord", back_populates="user")

class Character(Base):
    __tablename__ = "characters"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    age = Column(Integer, default=25)
    health = Column(Integer, default=100)
    happiness = Column(Integer, default=80)
    money = Column(Float, default=50000.0)
    energy = Column(Integer, default=100)
    reputation = Column(Integer, default=50)
    is_game_over = Column(Boolean, default=False)
    ending_type = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="character")
    history_records = relationship("HistoryRecord", back_populates="character")

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    event_type = Column(String, nullable=False)
    min_age = Column(Integer, default=0)
    max_age = Column(Integer, default=150)
    probability = Column(Float, default=1.0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    options = relationship("EventOption", back_populates="event")

class EventOption(Base):
    __tablename__ = "event_options"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    option_text = Column(String, nullable=False)
    health_change = Column(Integer, default=0)
    happiness_change = Column(Integer, default=0)
    money_change = Column(Float, default=0.0)
    energy_change = Column(Integer, default=0)
    reputation_change = Column(Integer, default=0)
    outcome_description = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    event = relationship("Event", back_populates="options")

class HistoryRecord(Base):
    __tablename__ = "history_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    character_id = Column(Integer, ForeignKey("characters.id"), nullable=False)
    record_type = Column(String, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    age_at_event = Column(Integer, nullable=False)
    health_before = Column(Integer, nullable=False)
    health_after = Column(Integer, nullable=False)
    happiness_before = Column(Integer, nullable=False)
    happiness_after = Column(Integer, nullable=False)
    money_before = Column(Float, nullable=False)
    money_after = Column(Float, nullable=False)
    energy_before = Column(Integer, nullable=False)
    energy_after = Column(Integer, nullable=False)
    reputation_before = Column(Integer, nullable=False)
    reputation_after = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="history_records")
    character = relationship("Character", back_populates="history_records")
