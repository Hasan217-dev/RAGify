
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from langchain_google_genai import (
    GoogleGenerativeAIEmbeddings,
    ChatGoogleGenerativeAI
)

from langchain_qdrant import QdrantVectorStore


# Load environment variables from project root
load_dotenv(
    Path(__file__).resolve().parent.parent / ".env",
    override=True
)

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    raise ValueError("GOOGLE_API_KEY not found")


# Initialize FastAPI
app = FastAPI(
    title="RAGify API",
    description="AI-powered PDF Question Answering API",
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Gemini Embeddings
embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-001",
    google_api_key=api_key
)


# Qdrant Connection
vector_db = QdrantVectorStore.from_existing_collection(
    embedding=embeddings,
    url="http://localhost:6333",
    collection_name="ragify_collection"
)


# Gemini LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-3.8-flash",
    temperature=0.3,
    google_api_key=api_key
)


# Request Schema
class ChatRequest(BaseModel):
    question: str


# Health Check API
@app.get("/")
def home():
    return {
        "message": "Welcome to RAGify API",
        "status": "running"
    }


# Chat API
@app.post("/api/chat")
def chat(request: ChatRequest):

    try:
        user_query = request.question.strip()

        if not user_query:
            raise HTTPException(
                status_code=400,
                detail="Question cannot be empty"
            )

        # Retrieve relevant documents
        search_results = vector_db.similarity_search(
            query=user_query,
            k=3
        )

        if not search_results:
            return {
                "answer": "I couldn't find the answer in the provided document.",
                "sources": []
            }

        # Build context
        context = "\n\n".join([
            f"Page Content: {result.page_content}\n"
            f"Page Number: {result.metadata.get('page_label', 'Unknown')}"
            for result in search_results
        ])

        # System Prompt
        system_prompt = f"""
        You are RAGify, an intelligent AI assistant.

        Answer the user's question using ONLY the provided context.

        Rules:
        1. Do not use outside knowledge.
        2. Do not make up information.
        3. If the answer is not in context, say:
           "I couldn't find the answer in the provided document."
        4. Give clear and simple answers.
        5. Answer in the same language as the user's question.

        Context:
        {context}

        User Question:
        {user_query}
        """

        # Gemini API Call
        response = llm.invoke(system_prompt)

        # Extract response text
        if isinstance(response.content, list):
            answer = "\n".join(
                item["text"]
                for item in response.content
                if item.get("type") == "text"
            )
        else:
            answer = response.content

        # Extract sources
        sources = [
            {
                "page": result.metadata.get(
                    "page_label", "Unknown"
                ),
                "file": Path(
                    result.metadata.get("source", "Unknown")
                ).name
            }
            for result in search_results
        ]

        return {
            "answer": answer,
            "sources": sources
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

