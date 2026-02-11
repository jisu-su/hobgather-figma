from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
# 프로젝트 설정에 따라 Base 임포트 경로는 달라질 수 있습니다.
# 기초 설정이 없다면 아래 내용을 일단 유지하세요.
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class ChatRoom(Base):
    __tablename__ = "chat_rooms"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)  # 예: "A모임 채팅방"
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # 관계 설정 (나중에 메시지를 불러올 때 사용)
    messages = relationship("Message", back_populates="room")

class Message(Base):
    __tablename__ = "messages"
    
    id = Column(Integer, primary_key=True, index=True)
    room_id = Column(Integer, ForeignKey("chat_rooms.id"))
    sender_id = Column(String)  # ✅ 재혁님과 약속한 '문자열' ID
    content = Column(Text)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    # 관계 설정
    room = relationship("ChatRoom", back_populates="messages")