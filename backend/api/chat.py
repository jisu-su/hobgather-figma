from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.services import chat_service

# 1. 임시 get_db 함수를 위로 올립니다 (순서 중요!)
def get_db():
    """임시 함수입니다. 실제 DB 연결 설정이 완료되면 교체하세요."""
    yield None

router = APIRouter(prefix="/api/chat")

# 2. 이제 아래 함수들이 get_db를 안전하게 인식합니다.
@router.post("/rooms/{room_id}/messages")
def send_message(room_id: int, sender_id: str, content: str, db: Session = Depends(get_db)):
    return chat_service.save_message(db, room_id, sender_id, content)

@router.get("/rooms/{room_id}/messages")
def get_messages(room_id: int, db: Session = Depends(get_db)):
    return chat_service.get_messages_by_room(db, room_id)