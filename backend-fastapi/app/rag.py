import os
import uuid
from typing import Dict, Any
from app.pageindex_service import page_indexer
from app.groq_service import groq_service

class RAGOrchestrator:
    """Orchestrates the Vectorless RAG workflow."""
    
    @staticmethod
    def ingest_document(file_path: str) -> Dict[str, Any]:
        """Processes a PDF and stores it in the PageIndex."""
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"File not found: {file_path}")
            
        doc_id = str(uuid.uuid4())
        
        try:
            total_pages = page_indexer.process_pdf(file_path, doc_id)
            return {
                "status": "success",
                "doc_id": doc_id,
                "pages_indexed": total_pages
            }
        except Exception as e:
            raise Exception(f"Failed to process document: {str(e)}")

    @staticmethod
    def answer_question(doc_id: str, query: str) -> Dict[str, Any]:
        """Retrieves context and generates an answer."""
        try:
            # 1. Vectorless Retrieval
            context_pages = page_indexer.retrieve(doc_id, query, top_k=4)
            
            # Extract cited pages for metadata
            cited_pages = [page["page_num"] for page in context_pages]
            
            # 2. LLM Generation
            answer = groq_service.generate_answer(query, context_pages)
            
            return {
                "status": "success",
                "answer": answer,
                "cited_pages": cited_pages
            }
        except ValueError as ve:
            return {"status": "error", "message": str(ve)}
        except Exception as e:
            return {"status": "error", "message": f"An error occurred during query generation: {str(e)}"}