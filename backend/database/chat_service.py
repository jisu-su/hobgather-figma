from sqlalchemy.orm import Session
from backend.database.models import Message, ChatRoom

# 메시지 저장 로직
def save_message(db: Session, room_id: int, sender_id: str, content: str):
    db_message = Message(room_id=room_id, sender_id=sender_id, content=content)
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    return db_message

# 메시지 목록 조회 로직
def get_messages_by_room(db: Session, room_id: int):
    return db.query(Message).filter(Message.room_id == room_id).order_by(Message.timestamp).all()