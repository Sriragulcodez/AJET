import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # App Settings
    HOST: str = "127.0.0.1"
    PORT: int = 8000
    FASTAPI_ENV: str = "development"
    
    # Groq Settings
    GROQ_API_KEY: str
    GROQ_MODEL: str = "llama-3.3-70b-versatile"
    
    # CORS Settings
    ALLOWED_ORIGINS: str = "http://localhost:3000,http://127.0.0.1:3000,http://localhost:5500"

    class Config:
        env_file = ".env.example"
        env_file_encoding = "utf-8"

# Instantiate settings to be imported across the app
settings = Settings()