from datetime import datetime
import os
from sqlalchemy.orm import Session

from backend.database import engine, SessionLocal, Base
from backend.models import User, Category, Meeting, Participant

# 비밀번호 해시는 나중에 구현 (지금은 평문 저장)
def get_password_hash(password):
    return password

def init_db():
    # 기존 DB 파일 삭제 (개발 편의를 위해 매번 초기화)
    if os.path.exists("backend/app.db"):
        os.remove("backend/app.db")
        print("🗑️ 기존 DB 삭제됨 (초기화)")

    # 테이블 새로 생성
    Base.metadata.create_all(bind=engine)
    print("✅ 테이블 생성 완료")

    db = SessionLocal()
    try:
        # 1. 유저 생성
        users = [
            User(email="test@example.com", nickname="김개발", password=get_password_hash("1234"), profile_image=""),
            User(email="minji@example.com", nickname="김민지", password=get_password_hash("1234"), profile_image=""),
            User(email="chulsoo@example.com", nickname="이철수", password=get_password_hash("1234"), profile_image=""),
        ]
        db.add_all(users)
        db.commit()
        # ID 확보를 위해 refresh
        for u in users: db.refresh(u)
        
        user1, user2, user3 = users[0], users[1], users[2]
        print(f"👤 유저 3명 생성: {user1.nickname}, {user2.nickname}, {user3.nickname}")

        # 2. 카테고리 생성
        categories = [
            Category(key="sports", icon="⚽", title="스포츠", description="운동 후 함께 맛있는 식사", color="bg-amber-50", icon_bg="bg-amber-100"),
            Category(key="esports", icon="🎮", title="e-스포츠 게임", description="롤·발로란트 함께 즐기기", color="bg-blue-50", icon_bg="bg-blue-100"),
            Category(key="music", icon="🎵", title="노래·공연", description="공연 함께 보고 이야기 나누기", color="bg-pink-50", icon_bg="bg-pink-100"),
            Category(key="hobby", icon="✨", title="아무개", description="트렌디한 취미 소모임", color="bg-purple-50", icon_bg="bg-purple-100"),
        ]
        db.add_all(categories)
        db.commit()
        for c in categories: db.refresh(c)
        cat_sports, cat_esports, cat_music, cat_hobby = categories

        print("📂 카테고리 4개 생성 완료")

        # 3. 모임(Meeting) 생성
        meetings = [
            Meeting(
                title="홍대 근처 축구 후 삼겹살 🥓",
                description="가볍게 풋살 차고 고기 먹으러 가실 분 구합니다!",
                location="홍대 상상마당 풋살장",
                meeting_date=datetime(2026, 2, 15, 14, 0),
                max_members=4,
                current_members=3,  # 민지, 개발, 철수
                creator_id=user2.id, # 김민지가 만듦
                category_id=cat_sports.id
            ),
            Meeting(
                title="강남 배드민턴 + 치맥 🏸",
                description="실력 무관! 즐겁게 치고 치맥해요.",
                location="강남 배드민턴 센터",
                meeting_date=datetime(2026, 2, 18, 19, 0),
                max_members=4,
                current_members=2, # 개발, 민지
                creator_id=user1.id, # 김개발이 만듦
                category_id=cat_sports.id
            ),
             Meeting(
                title="롤 5인큐 랭크 돌리실 분 🎮",
                description="골드-플레 구간 구합니다. 빡겜해요.",
                location="디스코드",
                meeting_date=datetime(2026, 2, 20, 21, 0),
                max_members=5,
                current_members=1,
                creator_id=user3.id, # 이철수가 만듦
                category_id=cat_esports.id
            ),
        ]
        db.add_all(meetings)
        db.commit()
        for m in meetings: db.refresh(m)
        m1, m2, m3 = meetings

        print(f"📅 모임 3개 생성: {m1.title}, {m2.title}...")

        # 4. 참가자(Participant) 연결
        parts = [
            # 모임 1 (홍대 축구): 민지(방장), 개발, 철수 참여
            Participant(user_id=user2.id, meeting_id=m1.id),
            Participant(user_id=user1.id, meeting_id=m1.id),
            Participant(user_id=user3.id, meeting_id=m1.id),

            # 모임 2 (강남 배드민턴): 개발(방장), 민지 참여
            Participant(user_id=user1.id, meeting_id=m2.id),
            Participant(user_id=user2.id, meeting_id=m2.id),

            # 모임 3 (롤): 철수(방장)만 있음
            Participant(user_id=user3.id, meeting_id=m3.id),
        ]
        db.add_all(parts)
        db.commit()
        print("🤝 참가자 데이터 연결 완료")
        
        print("🎉 초기 데이터 세팅 끝!")

    finally:
        db.close()

if __name__ == "__main__":
    init_db()
