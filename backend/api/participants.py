from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.database import models, db

# /api/meetings 로 시작하는 API 그룹 생성
# Swagger 문서에서는 participants 그룹으로 묶여서 보임
router = APIRouter(
    prefix="/api/meetings",
    tags=["participants"]
)

# 모임 참여 API
# POST /api/meetings/{meeting_id}/join
@router.post("/{meeting_id}/join")
def join_meeting(
    meeting_id: int,                    # URL 경로에서 받는 모임 ID
    user_id: int,                       # 참여하려는 사용자 ID (쿼리 or body로 전달)
    db: Session = Depends(db.get_db)    # 요청마다 DB 세션 자동 생성
):

    # 1️⃣ 모임 존재 확인
    # 해당 ID의 모임이 DB에 있는지 조회
    meeting = db.query(models.Meeting).filter(
        models.Meeting.id == meeting_id
    ).first()

    # 없으면 404 에러 반환
    if not meeting:
        raise HTTPException(
            status_code=404,
            detail="모임을 찾을 수 없습니다."
        )

    # 2️⃣ 정원 초과 체크
    # 현재 이 모임에 몇 명이 참여했는지 count
    current_participants = db.query(models.MeetingParticipant).filter(
        models.MeetingParticipant.meeting_id == meeting_id
    ).count()

    # 현재 참여 인원이 최대 정원 이상이면 참여 불가
    if current_participants >= meeting.max_participants:
        raise HTTPException(
            status_code=400,
            detail="정원이 초과되었습니다."
        )

    # 3️⃣ 중복 참여 체크 (아직 구현 안됨)
    # 같은 사용자가 이미 참여했는지 확인해야 함
    # 안 하면 같은 사람이 여러 번 참여 가능해짐 (버그 발생)

    # 예시 로직 (추후 구현)
    # existing = db.query(models.MeetingParticipant).filter(
    #     models.MeetingParticipant.meeting_id == meeting_id,
    #     models.MeetingParticipant.user_id == user_id
    # ).first()
    #
    # if existing:
    #     raise HTTPException(status_code=400, detail="이미 참여한 모임입니다.")

    # 4️⃣ 참여 정보 저장
    # MeetingParticipant 테이블에 새 레코드 생성
    # new_participant = models.MeetingParticipant(
    #     meeting_id=meeting_id,
    #     user_id=user_id
    # )
    #
    # db.add(new_participant)
    # db.commit()

    return {"message": "참여 완료"}

# 모임 참여 취소 API
# DELETE /api/meetings/{meeting_id}/leave
@router.delete("/{meeting_id}/leave")
def leave_meeting(
    meeting_id: int,
    user_id: int,
    db: Session = Depends(db.get_db)
):

    # 1️⃣ 참여 기록 찾기
    # 이 사용자가 해당 모임에 참여했는지 확인
    participant = db.query(models.MeetingParticipant).filter(
        models.MeetingParticipant.meeting_id == meeting_id,
        models.MeetingParticipant.user_id == user_id
    ).first()

    # 참여 기록이 없으면 취소할 것도 없음
    if not participant:
        raise HTTPException(
            status_code=404,
            detail="참여 정보가 없습니다."
        )

    # 2️⃣ 모임 상태 확인
    # 이미 매칭 완료된 모임이면 정책상 취소 불가
    meeting = db.query(models.Meeting).filter(
        models.Meeting.id == meeting_id
    ).first()

    if meeting.status == "matched":
        raise HTTPException(
            status_code=400,
            detail="이미 매칭된 모임은 취소할 수 없습니다."
        )

    # 3️⃣ 참여 기록 삭제
    db.delete(participant)
    db.commit()

    return {"message": "참여가 취소되었습니다."}
