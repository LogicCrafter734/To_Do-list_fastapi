from pydantic import BaseModel
from typing import List, Optional
from fastapi import APIRouter, HTTPException, status
from sqlalchemy.orm import joinedload
# CHANGE HERE: Double dots
from ..models import Workout, Routine
from ..deps import db_dependency, user_dependency

router = APIRouter(
    prefix='/routines',
    tags=['routines']
)

class RoutineBase(BaseModel):
    name: str
    description: Optional[str] = None

class RoutineCreate(RoutineBase):
    workouts: List[int] = []

@router.get("/")
def get_routines(db: db_dependency, user: user_dependency):
    return db.query(Routine).options(joinedload(Routine.workouts)).filter(Routine.user_id == user.get('id')).all()

@router.post("/")
def create_routine(db: db_dependency, user: user_dependency, routine_req: RoutineCreate):
    db_routine = Routine(
        name=routine_req.name,
        description=routine_req.description,
        user_id=user.get('id')
    )
    for w_id in routine_req.workouts:
        w_obj = db.query(Workout).filter(Workout.id == w_id).first()
        if w_obj:
            db_routine.workouts.append(w_obj)
            
    db.add(db_routine)
    db.commit()
    db.refresh(db_routine)
    return db.query(Routine).options(joinedload(Routine.workouts)).filter(Routine.id == db_routine.id).first()

@router.delete("/")
def delete_routine(db: db_dependency, user: user_dependency, routine_id: int):
    db_routine = db.query(Routine).filter(Routine.id == routine_id, Routine.user_id == user.get('id')).first()
    if db_routine:
        db.delete(db_routine)
        db.commit()
        return {"status": "deleted"}