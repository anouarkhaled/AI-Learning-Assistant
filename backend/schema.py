# schemas.py
from pydantic import BaseModel
from typing import Optional

class Answer(BaseModel):
    id: int
    question: str
    user_answer: str

class SubmitRequest(BaseModel):
    topic: str
    answers: list[Answer]
class LearnRequest(BaseModel):
    topic: str
