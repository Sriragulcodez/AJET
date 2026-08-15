import os
import shutil
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.config import settings
from app.rag import RAGOrchestrator

app = FastAPI(
    title="AJET",
    description="Vectorless RAG Backend using PageIndex and Groq",
    version="1.0.0"
)

# Parse CORS origins
origins = [origin.strip() for origin in settings.ALLOWED_ORIGINS.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure temp upload directory exists
TEMP_DIR = "temp_uploads"
os.makedirs(TEMP_DIR, exist_ok=True)

class QueryRequest(BaseModel):
    doc_id: str
    query: str

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "AJET FastAPI"}

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...)):
    """Accepts a PDF, processes it with Vectorless PageIndex, and returns a doc_id."""
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
    file_path = os.path.join(TEMP_DIR, file.filename)
    
    try:
        # Save file temporarily
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Ingest into PageIndex
        result = RAGOrchestrator.ingest_document(file_path)
        
        # Cleanup temporary file
        os.remove(file_path)
        
        return result
        
    except Exception as e:
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ask")
async def ask_question(request: QueryRequest):
    """Answers a question based on an uploaded document."""
    if not request.query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty.")
        
    result = RAGOrchestrator.answer_question(request.doc_id, request.query)
    
    if result.get("status") == "error":
        raise HTTPException(status_code=400, detail=result.get("message"))
        
    return result