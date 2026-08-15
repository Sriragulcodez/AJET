import re
import pdfplumber
from collections import defaultdict
from typing import List, Dict, Any, Tuple

# Basic English stop words to ignore during indexing
STOP_WORDS = {
    "the", "and", "is", "in", "to", "of", "it", "that", "this", "for", "on", 
    "with", "as", "by", "an", "be", "are", "from", "at", "which", "or", "was"
}

class PageIndexService:
    """
    Vectorless RAG implementation.
    Uses term-frequency and page-level chunking to find relevant context.
    """
    
    def __init__(self):
        # In-memory storage for documents. 
        # Structure: { doc_id: { "pages": { page_num: "text" }, "index": { word: { page_num: count } } } }
        self.documents = {}

    def _tokenize(self, text: str) -> List[str]:
        """Cleans and tokenizes text into lowercase words."""
        # Remove non-alphanumeric characters and split
        words = re.findall(r'\b[a-zA-Z0-9]+\b', text.lower())
        return [w for w in words if w not in STOP_WORDS and len(w) > 2]

    def process_pdf(self, file_path: str, doc_id: str) -> int:
        """
        Parses a PDF page by page, builds a term-frequency index, and stores it in memory.
        Returns the total number of pages indexed.
        """
        pages_text = {}
        inverted_index = defaultdict(lambda: defaultdict(int))
        
        with pdfplumber.open(file_path) as pdf:
            for i, page in enumerate(pdf.pages):
                page_num = i + 1
                text = page.extract_text() or ""
                
                # Clean and store original text for context injection
                clean_text = text.replace('\n', ' ').strip()
                pages_text[page_num] = clean_text
                
                # Build frequency index for this page
                tokens = self._tokenize(clean_text)
                for token in tokens:
                    inverted_index[token][page_num] += 1
                    
        self.documents[doc_id] = {
            "pages": pages_text,
            "index": inverted_index
        }
        
        return len(pages_text)

    def retrieve(self, doc_id: str, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        """
        Scores pages based on keyword frequency match with the query.
        Returns the top_k most relevant pages.
        """
        if doc_id not in self.documents:
            raise ValueError("Document ID not found in memory.")
            
        doc_data = self.documents[doc_id]
        query_tokens = self._tokenize(query)
        
        # page_scores: { page_num: total_score }
        page_scores = defaultdict(float)
        
        # Calculate scores using simple Term Frequency
        for token in query_tokens:
            if token in doc_data["index"]:
                for page_num, count in doc_data["index"][token].items():
                    page_scores[page_num] += count
                    
        # Sort pages by score descending
        sorted_pages = sorted(page_scores.items(), key=lambda x: x[1], reverse=True)
        
        # Fetch the text for the top_k pages
        top_pages = sorted_pages[:top_k]
        
        results = []
        for page_num, score in top_pages:
            # Only include pages that actually had some matching score
            if score > 0:
                results.append({
                    "page_num": page_num,
                    "text": doc_data["pages"][page_num],
                    "score": score
                })
                
        # Fallback: if no keywords matched, just return the first page to give the LLM something
        if not results and len(doc_data["pages"]) > 0:
            results.append({
                "page_num": 1,
                "text": doc_data["pages"][1][:1500],
                "score": 0.0
            })
            
        return results

# Singleton instance
page_indexer = PageIndexService()