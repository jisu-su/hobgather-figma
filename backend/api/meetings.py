from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from backend.database import models 
from backend.database.db import get_db # DB 세션 가져오기
from sqlalchemy import or_ # OR 조건을 쓰기 위해 or_를 임포트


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
    
    # 검색 쿼리 로직
    # 예: 제목 LIKE 검색, 카테고리 필터, 상태 필터 등
    # 1. 기본 쿼리 시작: 모든 모임을 가져올 준비
    query = db.query(models.Meeting)

    # 2. 키워드 필터: 제목(title)이나 설명(description)에 키워드가 포함되어 있는지 확인
    if keyword:
        # f-string을 사용해서 %keyword% 형태를 만듭니다.
        search_pattern = f"%{keyword}%"
        query = query.filter(
        or_(
            models.Meeting.title.ilike(search_pattern), # .ilike로 대소문자 구분 없애기
            models.Meeting.description.ilike(search_pattern)
        )
    )
    # 3. 카테고리 필터: 선택한 카테고리 ID와 일치하는지 확인
    if category_id:
        query = query.filter(models.Meeting.category_id == category_id)

    # 4. 상태 필터: 모집 중인 것만 볼지 등을 결정 (Query 기본값이 "recruiting"이므로 항상 필터링됨)
    if status:
        query = query.filter(models.Meeting.status == status)

    # 5. 정렬 및 실행: 최신순으로 정렬해서 리스트로 반환
    results = query.order_by(models.Meeting.created_at.desc()).all()
    
    return results
