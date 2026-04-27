from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import random
from datetime import datetime

from database import Base, engine, get_db
from models import User, Character, Event, EventOption, HistoryRecord
from schemas import (
    UserCreate, UserLogin, UserResponse, Token,
    CharacterResponse, EventResponse, EventOptionChoice,
    HistoryRecordResponse, EndingResponse, CharacterStatsResponse
)
from auth import (
    get_password_hash, verify_password, create_access_token,
    get_current_user
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Life Simulator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_or_create_character(user: User, db: Session) -> Character:
    character = db.query(Character).filter(Character.user_id == user.id).first()
    if not character:
        character = Character(
            user_id=user.id,
            age=25,
            health=100,
            happiness=80,
            money=50000.0,
            energy=100,
            reputation=50
        )
        db.add(character)
        db.commit()
        db.refresh(character)
    return character

def create_history_record(
    user: User,
    character: Character,
    record_type: str,
    title: str,
    description: str,
    db: Session,
    health_before: Optional[int] = None,
    happiness_before: Optional[int] = None,
    money_before: Optional[float] = None,
    energy_before: Optional[int] = None,
    reputation_before: Optional[int] = None
) -> HistoryRecord:
    record = HistoryRecord(
        user_id=user.id,
        character_id=character.id,
        record_type=record_type,
        title=title,
        description=description,
        age_at_event=character.age,
        health_before=health_before if health_before is not None else character.health,
        health_after=character.health,
        happiness_before=happiness_before if happiness_before is not None else character.happiness,
        happiness_after=character.happiness,
        money_before=money_before if money_before is not None else character.money,
        money_after=character.money,
        energy_before=energy_before if energy_before is not None else character.energy,
        energy_after=character.energy,
        reputation_before=reputation_before if reputation_before is not None else character.reputation,
        reputation_after=character.reputation
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def check_ending(character: Character) -> Optional[dict]:
    if character.health <= 0:
        return {
            "ending_type": "overwork",
            "title": "过劳结局",
            "description": "你的健康状况急剧恶化，最终因为过度劳累而离开了这个世界。人生短暂，健康才是最重要的财富。"
        }
    
    if character.money >= 10000000:
        return {
            "ending_type": "rich",
            "title": "富豪人生",
            "description": "恭喜你！你积累了巨额财富，成为了真正的人生赢家。你的名字将被载入富豪榜。"
        }
    
    if character.happiness >= 90 and character.age >= 60:
        return {
            "ending_type": "peaceful",
            "title": "平静人生",
            "description": "你度过了平静而幸福的一生。虽然没有大富大贵，但你找到了内心的宁静和满足。"
        }
    
    if character.age >= 80:
        return {
            "ending_type": "ordinary",
            "title": "平凡人生",
            "description": "你度过了漫长而平凡的一生。虽然没有惊天动地的成就，但你体验了人生的酸甜苦辣，这本身就是一种财富。"
        }
    
    return None

@app.post("/api/auth/register", response_model=UserResponse)
def register(user_data: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(
        (User.username == user_data.username) | (User.email == user_data.email)
    ).first()
    
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="用户名或邮箱已存在"
        )
    
    hashed_password = get_password_hash(user_data.password)
    new_user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hashed_password
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return new_user

@app.post("/api/auth/login", response_model=Token)
def login(login_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == login_data.username).first()
    
    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="用户名或密码错误",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(
        data={"sub": user.username, "user_id": user.id}
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/users/me", response_model=UserResponse)
def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user

@app.get("/api/character", response_model=CharacterResponse)
def get_character(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    character = get_or_create_character(current_user, db)
    return character

@app.get("/api/character/stats", response_model=CharacterStatsResponse)
def get_character_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    character = get_or_create_character(current_user, db)
    return CharacterStatsResponse(
        age=character.age,
        health=character.health,
        happiness=character.happiness,
        money=character.money,
        energy=character.energy,
        reputation=character.reputation
    )

@app.get("/api/events/random", response_model=EventResponse)
def get_random_event(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    character = get_or_create_character(current_user, db)
    
    if character.is_game_over:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="游戏已结束，请先重启人生"
        )
    
    events = db.query(Event).filter(
        Event.is_active == True,
        Event.min_age <= character.age,
        Event.max_age >= character.age
    ).all()
    
    if not events:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="没有可用的事件"
        )
    
    random_event = random.choice(events)
    return random_event

@app.post("/api/events/{event_id}/choose", response_model=CharacterStatsResponse)
def choose_event_option(
    event_id: int,
    choice: EventOptionChoice,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    character = get_or_create_character(current_user, db)
    
    if character.is_game_over:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="游戏已结束，请先重启人生"
        )
    
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="事件不存在"
        )
    
    option = db.query(EventOption).filter(
        EventOption.id == choice.option_id,
        EventOption.event_id == event_id
    ).first()
    
    if not option:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="选项不存在"
        )
    
    health_before = character.health
    happiness_before = character.happiness
    money_before = character.money
    energy_before = character.energy
    reputation_before = character.reputation
    
    character.health = max(0, min(100, character.health + option.health_change))
    character.happiness = max(0, min(100, character.happiness + option.happiness_change))
    character.money = max(0, character.money + option.money_change)
    character.energy = max(0, min(100, character.energy + option.energy_change))
    character.reputation = max(0, min(100, character.reputation + option.reputation_change))
    
    create_history_record(
        user=current_user,
        character=character,
        record_type="choice",
        title=f"选择: {option.option_text}",
        description=option.outcome_description or f"你选择了：{option.option_text}",
        db=db,
        health_before=health_before,
        happiness_before=happiness_before,
        money_before=money_before,
        energy_before=energy_before,
        reputation_before=reputation_before
    )
    
    ending = check_ending(character)
    if ending:
        character.is_game_over = True
        character.ending_type = ending["ending_type"]
        create_history_record(
            user=current_user,
            character=character,
            record_type="ending",
            title=ending["title"],
            description=ending["description"],
            db=db
        )
    
    db.commit()
    db.refresh(character)
    
    return CharacterStatsResponse(
        age=character.age,
        health=character.health,
        happiness=character.happiness,
        money=character.money,
        energy=character.energy,
        reputation=character.reputation
    )

@app.post("/api/character/age-up", response_model=CharacterStatsResponse)
def age_up_character(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    character = get_or_create_character(current_user, db)
    
    if character.is_game_over:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="游戏已结束，请先重启人生"
        )
    
    health_before = character.health
    happiness_before = character.happiness
    money_before = character.money
    energy_before = character.energy
    reputation_before = character.reputation
    
    character.age += 1
    
    if character.health < 50:
        if character.energy > 30:
            health_change = random.randint(1, 3)
        else:
            health_change = random.randint(-3, -1)
    elif character.health > 80:
        health_change = random.randint(-2, 0)
    else:
        health_change = random.randint(-1, 1)
    
    character.health = max(0, min(100, character.health + health_change))
    
    energy_recovery = random.randint(5, 15)
    character.energy = min(100, character.energy + energy_recovery)
    
    happiness_fluctuation = random.randint(-2, 2)
    character.happiness = max(0, min(100, character.happiness + happiness_fluctuation))
    
    create_history_record(
        user=current_user,
        character=character,
        record_type="time",
        title=f"年龄增长: {character.age}岁",
        description=f"又一年过去了，你现在{character.age}岁了。",
        db=db,
        health_before=health_before,
        happiness_before=happiness_before,
        money_before=money_before,
        energy_before=energy_before,
        reputation_before=reputation_before
    )
    
    ending = check_ending(character)
    if ending:
        character.is_game_over = True
        character.ending_type = ending["ending_type"]
        create_history_record(
            user=current_user,
            character=character,
            record_type="ending",
            title=ending["title"],
            description=ending["description"],
            db=db
        )
    
    db.commit()
    db.refresh(character)
    
    return CharacterStatsResponse(
        age=character.age,
        health=character.health,
        happiness=character.happiness,
        money=character.money,
        energy=character.energy,
        reputation=character.reputation
    )

@app.get("/api/history", response_model=List[HistoryRecordResponse])
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: int = 50
):
    character = get_or_create_character(current_user, db)
    
    records = db.query(HistoryRecord).filter(
        HistoryRecord.character_id == character.id
    ).order_by(HistoryRecord.created_at.desc()).limit(limit).all()
    
    return records

@app.get("/api/ending", response_model=EndingResponse)
def get_ending(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    character = get_or_create_character(current_user, db)
    
    if not character.is_game_over or not character.ending_type:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="游戏尚未结束"
        )
    
    ending_descriptions = {
        "overwork": {
            "title": "过劳结局",
            "description": "你的健康状况急剧恶化，最终因为过度劳累而离开了这个世界。人生短暂，健康才是最重要的财富。"
        },
        "rich": {
            "title": "富豪人生",
            "description": "恭喜你！你积累了巨额财富，成为了真正的人生赢家。你的名字将被载入富豪榜。"
        },
        "peaceful": {
            "title": "平静人生",
            "description": "你度过了平静而幸福的一生。虽然没有大富大贵，但你找到了内心的宁静和满足。"
        },
        "ordinary": {
            "title": "平凡人生",
            "description": "你度过了漫长而平凡的一生。虽然没有惊天动地的成就，但你体验了人生的酸甜苦辣，这本身就是一种财富。"
        }
    }
    
    ending = ending_descriptions.get(character.ending_type, {
        "title": "未知结局",
        "description": "你的人生有了一个独特的结局。"
    })
    
    total_events = db.query(HistoryRecord).filter(
        HistoryRecord.character_id == character.id
    ).count()
    
    return EndingResponse(
        ending_type=character.ending_type,
        title=ending["title"],
        description=ending["description"],
        final_age=character.age,
        final_health=character.health,
        final_happiness=character.happiness,
        final_money=character.money,
        final_energy=character.energy,
        final_reputation=character.reputation,
        total_events=total_events
    )

@app.post("/api/character/restart", response_model=CharacterResponse)
def restart_character(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    character = get_or_create_character(current_user, db)
    
    character.age = 25
    character.health = 100
    character.happiness = 80
    character.money = 50000.0
    character.energy = 100
    character.reputation = 50
    character.is_game_over = False
    character.ending_type = None
    
    db.query(HistoryRecord).filter(HistoryRecord.character_id == character.id).delete()
    
    db.commit()
    db.refresh(character)
    
    create_history_record(
        user=current_user,
        character=character,
        record_type="restart",
        title="人生重启",
        description="你选择了重新开始自己的人生。新的旅程即将展开！",
        db=db
    )
    
    return character

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}
