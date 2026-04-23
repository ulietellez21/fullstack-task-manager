from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional
from app.models.models import Priority

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: str
    created_at: datetime
    model_config = {"from_attributes": True}

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

class LoginIn(BaseModel):
    email: EmailStr
    password: str

class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = ""
    priority: Optional[Priority] = Priority.medium
    due_date: Optional[str] = None

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None
    priority: Optional[Priority] = None
    due_date: Optional[str] = None

class TaskOut(BaseModel):
    id: int
    title: str
    description: str
    completed: bool
    priority: Priority
    due_date: Optional[str]
    created_at: datetime
    updated_at: datetime
    model_config = {"from_attributes": True}
