from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.database import models, db

router = APIRouter(
    prefix="/api/meetings",
    tags=["participants"]
)

# 모임 참여 API
@router.post("/{meeting_id}/join")
def join_meeting(meeting_id: int, user_id: int, db: Session = Depends(db.get_db)):
    # 1. 모임 존재 확인
    meeting = db.query(models.Meeting).filter(models.Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="모임을 찾을 수 없습니다.")

    # 2. 정원 초과 체크 (현재 참여자 수 계산)
    current_participants = db.query(models.MeetingParticipant).filter(
        models.MeetingParticipant.meeting_id == meeting_id
    ).count()

    if current_participants >= meeting.max_participants:
        raise HTTPException(status_code=400, detail="정원이 초과되었습니다.")

    # 3. 중복 참여 체크
    # ... (여기에 로직 추가 예정)

    # 4. 참여 정보 저장
    # ...
    return {"message": "참여 완료"}