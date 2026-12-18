# backend/main.py
from fastapi import Depends, FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlmodel import Session

from database import get_session

app = FastAPI(title="MindVault API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"app": "MindVault", "status": "ok"}


@app.get("/health")
def health_check(response: Response, session: Session = Depends(get_session)):
    try:
        # session.execute(text("SELECT 1"))
        session.execute(text("SELECT 1"))
    except SQLAlchemyError:
        response.status_code = 503
        return {"status": "error", "database": "unreachable"}

    return {"status": "ok", "database": "ok"}