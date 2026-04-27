from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, Event, EventOption

def init_events():
    Base.metadata.create_all(bind=engine)
    db: Session = SessionLocal()
    
    try:
        if db.query(Event).count() > 0:
            print("Events already initialized.")
            return
        
        events_data = [
            {
                "title": "加班请求",
                "description": "你的老板发来消息，需要你今晚加班完成一个紧急项目。",
                "event_type": "work",
                "options": [
                    {
                        "option_text": "接受加班",
                        "health_change": -10,
                        "happiness_change": -5,
                        "money_change": 5000,
                        "energy_change": -15,
                        "reputation_change": 10,
                        "outcome_description": "你加班到深夜，虽然疲惫但获得了老板的认可和额外收入。"
                    },
                    {
                        "option_text": "直接拒绝",
                        "health_change": 0,
                        "happiness_change": 10,
                        "money_change": 0,
                        "energy_change": 0,
                        "reputation_change": -10,
                        "outcome_description": "你果断拒绝了加班请求，享受了一个放松的夜晚，但老板似乎有些不满。"
                    },
                    {
                        "option_text": "协商时间",
                        "health_change": -5,
                        "happiness_change": 2,
                        "money_change": 2500,
                        "energy_change": -8,
                        "reputation_change": 2,
                        "outcome_description": "你和老板协商后，只需要加班半天，双方都比较满意。"
                    }
                ]
            },
            {
                "title": "生病",
                "description": "你感觉身体不适，可能是最近太累了。需要做出选择。",
                "event_type": "health",
                "options": [
                    {
                        "option_text": "请假休息",
                        "health_change": 15,
                        "happiness_change": 5,
                        "money_change": -2000,
                        "energy_change": 20,
                        "reputation_change": -3,
                        "outcome_description": "你在家休息了一天，身体恢复了不少，但损失了当天的工资。"
                    },
                    {
                        "option_text": "带病工作",
                        "health_change": -15,
                        "happiness_change": -10,
                        "money_change": 0,
                        "energy_change": -25,
                        "reputation_change": 5,
                        "outcome_description": "你坚持工作，但病情加重了，同事们看到了你的敬业精神。"
                    },
                    {
                        "option_text": "去医院检查",
                        "health_change": 10,
                        "happiness_change": 0,
                        "money_change": -5000,
                        "energy_change": 5,
                        "reputation_change": -2,
                        "outcome_description": "你去医院做了全面检查，虽然花了不少钱，但确认了没有大问题。"
                    }
                ]
            },
            {
                "title": "升职机会",
                "description": "公司有一个晋升机会，但需要更多的工作时间和责任。",
                "event_type": "work",
                "options": [
                    {
                        "option_text": "积极争取",
                        "health_change": -8,
                        "happiness_change": 15,
                        "money_change": 15000,
                        "energy_change": -10,
                        "reputation_change": 15,
                        "outcome_description": "你成功获得了晋升职位，薪资大幅提升，但压力也更大了。"
                    },
                    {
                        "option_text": "保持现状",
                        "health_change": 0,
                        "happiness_change": 5,
                        "money_change": 0,
                        "energy_change": 0,
                        "reputation_change": 0,
                        "outcome_description": "你选择维持现状，继续过着安稳的生活。"
                    }
                ]
            },
            {
                "title": "投资机会",
                "description": "一个朋友推荐了一个看起来不错的投资项目，但有一定风险。",
                "event_type": "money",
                "options": [
                    {
                        "option_text": "大胆投资",
                        "health_change": -5,
                        "happiness_change": -5,
                        "money_change": 25000,
                        "energy_change": -5,
                        "reputation_change": 0,
                        "outcome_description": "幸运！投资获得了不错的回报，你的财富增加了。"
                    },
                    {
                        "option_text": "谨慎拒绝",
                        "health_change": 0,
                        "happiness_change": 2,
                        "money_change": 0,
                        "energy_change": 0,
                        "reputation_change": 0,
                        "outcome_description": "你选择不冒险，虽然可能错过机会，但也避免了潜在损失。"
                    },
                    {
                        "option_text": "小额尝试",
                        "health_change": -2,
                        "happiness_change": 0,
                        "money_change": 8000,
                        "energy_change": -2,
                        "reputation_change": 0,
                        "outcome_description": "你用小额资金尝试，获得了一些收益，风险可控。"
                    }
                ]
            },
            {
                "title": "旅行邀请",
                "description": "朋友们计划组织一次旅行，邀请你一起参加。",
                "event_type": "social",
                "options": [
                    {
                        "option_text": "欣然接受",
                        "health_change": 5,
                        "happiness_change": 20,
                        "money_change": -8000,
                        "energy_change": 15,
                        "reputation_change": 5,
                        "outcome_description": "你度过了一个愉快的假期，身心都得到了放松，和朋友们的关系也更好了。"
                    },
                    {
                        "option_text": "婉言拒绝",
                        "health_change": 0,
                        "happiness_change": -5,
                        "money_change": 0,
                        "energy_change": 0,
                        "reputation_change": -2,
                        "outcome_description": "你选择留在家里，虽然省了钱，但错过了和朋友们相聚的机会。"
                    }
                ]
            },
            {
                "title": "人际冲突",
                "description": "你和一个同事/朋友发生了争执，需要处理这个情况。",
                "event_type": "social",
                "options": [
                    {
                        "option_text": "主动和解",
                        "health_change": 0,
                        "happiness_change": 10,
                        "money_change": 0,
                        "energy_change": -5,
                        "reputation_change": 8,
                        "outcome_description": "你主动迈出第一步，成功化解了矛盾，双方都感到轻松。"
                    },
                    {
                        "option_text": "坚持己见",
                        "health_change": -5,
                        "happiness_change": -10,
                        "money_change": 0,
                        "energy_change": -10,
                        "reputation_change": -5,
                        "outcome_description": "冲突升级，双方关系变得紧张，你也因此感到不快。"
                    },
                    {
                        "option_text": "保持冷静，暂时回避",
                        "health_change": 0,
                        "happiness_change": 0,
                        "money_change": 0,
                        "energy_change": 0,
                        "reputation_change": 0,
                        "outcome_description": "你选择冷静一段时间，让双方都有机会反思，避免了矛盾进一步升级。"
                    }
                ]
            },
            {
                "title": "失业危机",
                "description": "公司经营不善，可能会进行裁员，你的职位也受到了影响。",
                "event_type": "work",
                "options": [
                    {
                        "option_text": "积极寻找新工作",
                        "health_change": -10,
                        "happiness_change": -8,
                        "money_change": -3000,
                        "energy_change": -15,
                        "reputation_change": 0,
                        "outcome_description": "你开始积极投递简历，虽然过程辛苦，但找到了新的工作机会。"
                    },
                    {
                        "option_text": "申请内部调岗",
                        "health_change": -5,
                        "happiness_change": -3,
                        "money_change": -1000,
                        "energy_change": -8,
                        "reputation_change": 2,
                        "outcome_description": "你成功申请到了公司其他部门的职位，虽然薪资有所下降，但保住了工作。"
                    },
                    {
                        "option_text": "休息一段时间",
                        "health_change": 8,
                        "happiness_change": 5,
                        "money_change": -10000,
                        "energy_change": 15,
                        "reputation_change": 0,
                        "outcome_description": "你决定利用这段时间休息调整，思考人生方向，但储蓄也减少了不少。"
                    }
                ]
            },
            {
                "title": "学习机会",
                "description": "有一个新的技能培训课程，有助于你的职业发展。",
                "event_type": "growth",
                "options": [
                    {
                        "option_text": "报名参加",
                        "health_change": -3,
                        "happiness_change": 8,
                        "money_change": -5000,
                        "energy_change": -5,
                        "reputation_change": 5,
                        "outcome_description": "你学习了新技能，虽然花费了时间和金钱，但为未来发展打下了基础。"
                    },
                    {
                        "option_text": "自学相关知识",
                        "health_change": -2,
                        "happiness_change": 5,
                        "money_change": -500,
                        "energy_change": -3,
                        "reputation_change": 2,
                        "outcome_description": "你通过网络资源自学，虽然进展较慢，但成本较低。"
                    },
                    {
                        "option_text": "暂时放弃",
                        "health_change": 0,
                        "happiness_change": -3,
                        "money_change": 0,
                        "energy_change": 0,
                        "reputation_change": 0,
                        "outcome_description": "你决定等以后有更多时间再考虑学习。"
                    }
                ]
            },
            {
                "title": "社交聚会",
                "description": "朋友们组织了一个聚会，邀请你参加。",
                "event_type": "social",
                "options": [
                    {
                        "option_text": "积极参与",
                        "health_change": 2,
                        "happiness_change": 15,
                        "money_change": -2000,
                        "energy_change": 8,
                        "reputation_change": 5,
                        "outcome_description": "你在聚会上玩得很开心，和朋友们的关系更近了一步。"
                    },
                    {
                        "option_text": "礼貌拒绝",
                        "health_change": 0,
                        "happiness_change": -3,
                        "money_change": 0,
                        "energy_change": 0,
                        "reputation_change": -1,
                        "outcome_description": "你选择在家休息，但错过了和朋友们相聚的机会。"
                    }
                ]
            },
            {
                "title": "意外收入",
                "description": "你收到了一笔意外的收入，可能是奖金、退税或其他来源。",
                "event_type": "money",
                "options": [
                    {
                        "option_text": "储蓄起来",
                        "health_change": 0,
                        "happiness_change": 5,
                        "money_change": 10000,
                        "energy_change": 0,
                        "reputation_change": 0,
                        "outcome_description": "你把这笔钱存了起来，为未来增加了一份保障。"
                    },
                    {
                        "option_text": "犒劳自己",
                        "health_change": 3,
                        "happiness_change": 18,
                        "money_change": 3000,
                        "energy_change": 10,
                        "reputation_change": 0,
                        "outcome_description": "你用这笔钱买了心仪已久的东西，或者享受了一次美好的体验，心情非常愉悦。"
                    },
                    {
                        "option_text": "投资未来",
                        "health_change": 0,
                        "happiness_change": 3,
                        "money_change": 8000,
                        "energy_change": 0,
                        "reputation_change": 3,
                        "outcome_description": "你把这笔钱用于学习或投资，虽然当下没有享受，但为未来创造了更多可能。"
                    }
                ]
            }
        ]
        
        for event_data in events_data:
            options_data = event_data.pop("options")
            event = Event(**event_data)
            db.add(event)
            db.flush()
            
            for option_data in options_data:
                option = EventOption(event_id=event.id, **option_data)
                db.add(option)
        
        db.commit()
        print("Events initialized successfully!")
        
    except Exception as e:
        print(f"Error initializing events: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_events()
