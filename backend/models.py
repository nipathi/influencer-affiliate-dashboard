from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class User(BaseModel):
    id: int
    email: str
    role: str  # admin, influencer

class Influencer(BaseModel):
    id: int
    user_id: int
    referral_code: str

class Sale(BaseModel):
    id: int
    influencer_id: int
    amount: float
    date: datetime
    status: str  # converted, pending

class Payment(BaseModel):
    id: int
    influencer_id: int
    amount: float
    status: str  # pending, approved, paid
    created_at: datetime

class Insight(BaseModel):
    id: int
    text: str
    type: str  # conversion, performance, fraud
