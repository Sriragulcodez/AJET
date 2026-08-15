from groq import Groq
from app.config import settings
from typing import List, Dict, Any

class GroqService:
    """Service to handle communication with the Groq API for LLM inference."""
    
    def __init__(self):
        self.client = Groq(api_key=settings.GROQ_API_KEY)
        self.model = settings.GROQ_MODEL
        
    def generate_answer(self, query: str, context_pages: List[Dict[str, Any]]) -> str:
        """
        Constructs a prompt with injected context and queries the Groq model.
        """
        # Format the context strictly with page numbers
        formatted_context = ""
        for page in context_pages:
            formatted_context += f"\n--- PAGE {page['page_num']} ---\n{page['text']}\n"
            
        system_prompt = (
            "You are an intelligent, highly accurate document assistant. "
            "Your task is to answer the user's question based strictly on the provided document context.\n"
            "Rules:\n"
            "1. Base your answer ONLY on the provided context.\n"
            "2. If the answer is not in the context, say 'I cannot find the answer in the provided document.'\n"
            "3. Always cite the page number(s) you used to formulate your answer at the end of sentences (e.g., [Page 4]).\n"
            "4. Keep your answer clear, concise, and professional."
        )
        
        user_prompt = f"Context from Document:\n{formatted_context}\n\nUser Question: {query}"
        
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ]
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.2, # Low temperature for factual accuracy
                max_tokens=1024,
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Error communicating with AI model: {str(e)}"

# Singleton instance
groq_service = GroqService()