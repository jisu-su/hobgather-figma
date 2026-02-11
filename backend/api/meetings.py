from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from backend.database import models  # 경명님이 만든 모델
from backend.database.db import get_db # DB 세션 가져오기

