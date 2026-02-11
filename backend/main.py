from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from backend.database import get_db
from backend.models import Category
from backend.init_data import init_db

app = FastAPI(title="Why Do You Code API")

# CORS 설정: 개발 환경에서는 모든 origin 허용
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    """서버 시작 시 DB 테이블 생성 + 초기 데이터 삽입"""
    init_db()


@app.get("/api/categories")
def get_categories(db: Session = Depends(get_db)):
    """카테고리 목록 조회 → Home.tsx에서 사용"""
    categories = db.query(Category).all()
    return [
        {
            "id": cat.key,        # 프론트에서 라우팅용으로 key를 id로 사용
            "icon": cat.icon,
            "title": cat.title,
            "description": cat.description,
            "color": cat.color,
            "iconBg": cat.icon_bg,
            "available": cat.available,
        }
        for cat in categories
    ]


@app.get("/")
def root():
    return {"message": "Why Do You Code API 서버 정상 작동 중! 🚀"}
