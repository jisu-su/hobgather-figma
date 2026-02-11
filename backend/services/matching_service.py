import random
from sqlalchemy.orm import Session
from backend.database import models
from datetime import datetime


def execute_matching(meeting_id: int, db: Session):

    # 1️⃣ 모임 정보 조회
    # 해당 meeting_id를 가진 모임을 DB에서 가져옴
    meeting = db.query(models.Meeting).filter(
        models.Meeting.id == meeting_id
    ).first()

    # 모임이 존재하지 않거나,
    # 이미 매칭이 완료된 모임이면 실행 중단
    if not meeting or meeting.status == "matched":
        return False

    # 2️⃣ 참여자 목록 조회
    # 해당 모임에 참여한 모든 사용자 조회
    participants = db.query(models.MeetingParticipant).filter(
        models.MeetingParticipant.meetig_id == meeting_id
    ).all()

    # MeetingParticipant 객체에서 user_id만 추출
    user_ids = [p.user_id for p in participants]

    # 최소 인원 체크 (2명 미만이면 팀 구성 불가)
    if len(user_ids) < 2:
        return False

    # 3️⃣ 랜덤 섞기 (핵심 🔥)
    # 리스트를 무작위로 섞음
    # 이 한 줄이 랜덤 매칭의 핵심
    random.shuffle(user_ids)

    # 4️⃣ 팀 나누기 로직
    # 한 팀당 4명으로 설정
    team_size = 4

    # 0부터 시작해서 team_size 간격으로 반복
    # 예: 0, 4, 8, 12 ...
    for i in range(0, len(user_ids), team_size):

        # 현재 인덱스부터 team_size만큼 슬라이싱
        # 예: user_ids[0:4], user_ids[4:8]
        team_members = user_ids[i:i + team_size]

        # 몇 번째 팀인지 계산
        # i가 0이면 1팀
        # i가 4면 2팀
        team_id = (i // team_size) + 1

        # 팀원 각각을 Match 테이블에 저장
        for user_id in team_members:
            new_match = models.Match(
                meeting_id=meeting_id,
                user_id=user_id,
                team_id=team_id,
                matched_at=datetime.now()
            )

            # 세션에 추가 (아직 DB에 확정 저장은 아님)
            db.add(new_match)


    # 5️⃣ 모임 상태 변경
    # 매칭이 끝났으므로 상태를 'matched'로 변경
    meeting.status = "matched"

    # 위에서 add한 모든 Match 데이터 + status 변경
    # 한 번에 DB에 확정 저장
    db.commit()

    return True
