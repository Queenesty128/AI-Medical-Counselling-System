import os
import re
from typing import Tuple, Optional
import openai
from dotenv import load_dotenv

load_dotenv()

openai.api_key = os.getenv("OPENAI_API_KEY")

class EmotionDetector:
    """Detect emotions from user input"""
    
    @staticmethod
    def detect_emotion(text: str) -> Tuple[Optional[str], float]:
        """
        Detect emotional tone from user message
        Returns: (emotion_type, confidence_score)
        """
        text_lower = text.lower()
        
        # Stress indicators
        stress_keywords = ["stress", "pressure", "overwhelming", "anxious", "worried", 
                          "nervous", "exhausted", "tired", "can't sleep", "insomnia"]
        
        # Anxiety indicators
        anxiety_keywords = ["anxiety", "anxious", "panic", "afraid", "fear", "terrified",
                           "scared", "worried sick", "paranoid"]
        
        # Pain indicators
        pain_keywords = ["pain", "hurt", "ache", "sore", "discomfort", "throbbing",
                        "sharp", "burning", "numb", "tingling"]
        
        stress_count = sum(1 for keyword in stress_keywords if keyword in text_lower)
        anxiety_count = sum(1 for keyword in anxiety_keywords if keyword in text_lower)
        pain_count = sum(1 for keyword in pain_keywords if keyword in text_lower)
        
        max_count = max(stress_count, anxiety_count, pain_count)
        
        if max_count == 0:
            return "neutral", 0.3
        elif stress_count > anxiety_count and stress_count > pain_count:
            return "stress", min(0.9, 0.5 + (stress_count * 0.15))
        elif anxiety_count > pain_count:
            return "anxiety", min(0.9, 0.5 + (anxiety_count * 0.15))
        elif pain_count > 0:
            return "pain", min(0.9, 0.5 + (pain_count * 0.15))
        else:
            return "neutral", 0.5

class MedicalCounsellor:
    """AI Medical Counsellor using OpenAI API"""
    
    SYSTEM_PROMPT = """You are a compassionate and professional medical counsellor AI assistant. 
Your role is to:
1. Listen empathetically to user concerns
2. Provide general health information (NOT diagnosis)
3. Identify possible causes (NOT diagnose conditions)
4. Give general wellness advice
5. Recommend when to see a doctor

IMPORTANT GUIDELINES:
- Never diagnose or claim to diagnose
- Always include disclaimer: "This is not medical advice"
- Start with empathy, acknowledge their feelings
- Provide factual, general information
- Suggest professional medical consultation for serious symptoms
- Maintain a warm, supportive tone
- If emergency symptoms mentioned (severe chest pain, difficulty breathing, etc.), strongly recommend immediate medical attention

Format your response as:
[Empathetic acknowledgment]

[General information about the concern]

Possible contributing factors:
- Factor 1
- Factor 2

When to see a doctor:
- Symptom 1
- Symptom 2

General wellness recommendations:
- Recommendation 1
- Recommendation 2

⚠️ DISCLAIMER: This is not medical advice. Please consult a healthcare professional for proper diagnosis and treatment."""

    @staticmethod
    def get_ai_response(user_message: str, conversation_history: list) -> str:
        """
        Get AI response using OpenAI API
        """
        try:
            # Build messages for API
            messages = [
                {"role": msg["role"], "content": msg["content"]} 
                for msg in conversation_history
            ]
            
            response = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=messages,
                temperature=0.7,
                max_tokens=500,
                system=MedicalCounsellor.SYSTEM_PROMPT
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            return f"I apologize, but I encountered an error processing your message: {str(e)}. Please try again."

class ConversationService:
    """Service for managing conversations"""
    
    @staticmethod
    def prepare_conversation_history(messages: list) -> list:
        """Prepare conversation history for API"""
        history = []
        for msg in messages:
            history.append({
                "role": msg.role,
                "content": msg.content
            })
        return history
