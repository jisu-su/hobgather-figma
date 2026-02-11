from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# SQLite DB 파일 경로 (backend/app.db)
DATABASE_URL = "sqlite:///./backend/app.db"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}  # SQLite 전용 설정
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    """FastAPI 의존성 주입용: 요청마다 DB 세션을 열고 닫아줌"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
