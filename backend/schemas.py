from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(..., min_length=6, max_length=100)

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    user_id: Optional[int] = None
    username: Optional[str] = None

class CharacterBase(BaseModel):
    age: int = Field(default=25, ge=0, le=150)
    health: int = Field(default=100, ge=0, le=100)
    happiness: int = Field(default=80, ge=0, le=100)
    money: float = Field(default=50000.0, ge=0)
    energy: int = Field(default=100, ge=0, le=100)
    reputation: int = Field(default=50, ge=0, le=100)

class CharacterResponse(CharacterBase):
    id: int
    user_id: int
    is_game_over: bool
    ending_type: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class EventOptionResponse(BaseModel):
    id: int
    option_text: str
    health_change: int
    happiness_change: int
    money_change: float
    energy_change: int
    reputation_change: int
    outcome_description: Optional[str]

    class Config:
        from_attributes = True

class EventResponse(BaseModel):
    id: int
    title: str
    description: str
    event_type: str
    options: List[EventOptionResponse]

    class Config:
        from_attributes = True

class EventOptionChoice(BaseModel):
    option_id: int

class HistoryRecordResponse(BaseModel):
    id: int
    record_type: str
    title: str
    description: Optional[str]
    age_at_event: int
    health_before: int
    health_after: int
    happiness_before: int
    happiness_after: int
    money_before: float
    money_after: float
    energy_before: int
    energy_after: int
    reputation_before: int
    reputation_after: int
    created_at: datetime

    class Config:
        from_attributes = True

class EndingResponse(BaseModel):
    ending_type: str
    title: str
    description: str
    final_age: int
    final_health: int
    final_happiness: int
    final_money: float
    final_energy: int
    final_reputation: int
    total_events: int

class CharacterStatsResponse(BaseModel):
    age: int
    health: int
    happiness: int
    money: float
    energy: int
    reputation: int
