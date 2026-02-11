from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from backend.database import models  # 경명님이 만든 모델
from backend.database.db import get_db # DB 세션 가져오기


# FastAPI에서 여러 개의 API를 그룹으로 묶기 위한 객체
# "/api/meetings" 경로로 시작하는 API들을 이 router에 등록하게 됨
router = APIRouter(
    prefix="/api/meetings",   # 모든 경로 앞에 자동으로 붙음
    tags=["meetings"]         # Swagger 문서에서 그룹 이름
)
# GET 요청을 처리하는 API
# 최종 URL은: GET /api/meetings/search
@router.get("/search")
def search_meetings(
    # ex) 쿼리 파라미터: ?keyword=야구
    # 기본값 None → 안 보내면 필터 안 함
    keyword: str = Query(None),
    # ex) 쿼리 파라미터: ?category_id=1
    # 기본값 None → 카테고리 필터 안 함
    category_id: int = Query(None),
    # ex) 쿼리 파라미터: ?status=recruiting
    # 기본값은 'recruiting'
    # 아무것도 안 보내면 자동으로 모집중만 조회
    status: str = Query("recruiting"),
    # DB 세션을 FastAPI가 자동으로 주입해줌
    # Depends(get_db) → 요청이 들어올 때마다 DB 연결 생성
    db: Session = Depends(get_db)
):
    # 여기에 검색 쿼리 로직을 작성하게 됨
    # 예: 제목 LIKE 검색, 카테고리 필터, 상태 필터 등
    pass
