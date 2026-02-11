from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from backend.database import Base


class User(Base):
    """사용자 정보"""
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(100), unique=True, nullable=False)  # 로그인 ID 역할
    nickname = Column(String(50), nullable=False)             # 화면 표시 이름 (예: 김민지)
    password = Column(String(200), nullable=False)            # 암호화된 비번
    profile_image = Column(String(200), nullable=True)        # 프로필 이미지 URL
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # 관계 설정
    meetings_created = relationship("Meeting", back_populates="creator")
    participations = relationship("Participant", back_populates="user")


class Category(Base):
    """카테고리 (스포츠, 게임 등)"""
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(50), unique=True, nullable=False)      # 라우팅용 키 ('sports')
    icon = Column(String(10), nullable=False)                   # 이모지 ('⚽')
    title = Column(String(50), nullable=False)                  # 제목 ('스포츠')
    description = Column(String(200), nullable=False)           # 설명
    color = Column(String(50), nullable=False)                  # 배경색
    icon_bg = Column(String(50), nullable=False)                # 아이콘 배경색
    # available은 이제 Meeting 테이블에서 count()로 계산하는 게 정석이지만,
    # 성능상 편의를 위해 일단 유지하거나, 나중에 @property로 뺄 수 있음.
    available = Column(Integer, default=0)

    # 관계 설정
    meetings = relationship("Meeting", back_populates="category")


class Meeting(Base):
    """개설된 모임"""
    __tablename__ = "meetings"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    location = Column(String(100), nullable=False)    # 장소 ('홍대 상상마당')
    meeting_date = Column(DateTime, nullable=False)   # 모임 날짜/시간
    
    max_members = Column(Integer, default=4)          # 최대 인원
    current_members = Column(Integer, default=1)      # 현재 인원 (생성자 포함 1명부터)
    status = Column(String(20), default="recruiting") # recruiting(모집중), full(마감), done(종료)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # FK
    creator_id = Column(Integer, ForeignKey("users.id"))
    category_id = Column(Integer, ForeignKey("categories.id"))

    # 관계 설정
    creator = relationship("User", back_populates="meetings_created")
    category = relationship("Category", back_populates="meetings")
    participants = relationship("Participant", back_populates="meeting")


class Participant(Base):
    """모임 참가자 명단 (N:M 해소 테이블)"""
    __tablename__ = "participants"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    meeting_id = Column(Integer, ForeignKey("meetings.id"))
    joined_at = Column(DateTime(timezone=True), server_default=func.now())

    # 관계 설정
    user = relationship("User", back_populates="participations")
    meeting = relationship("Meeting", back_populates="participants")
