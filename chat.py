
import os
from pathlib import Path
from dotenv import load_dotenv

from langchain_google_genai import (
    GoogleGenerativeAIEmbeddings,
    ChatGoogleGenerativeAI
)

from langchain_qdrant import QdrantVectorStore


# Load environment variables
load_dotenv(Path(__file__).parent / ".env", override=True)

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    raise ValueError("GOOGLE_API_KEY not found in .env")


# Initialize Gemini Embeddings
embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-001",
    google_api_key=api_key
)


# Connect to existing Qdrant collection
vector_db = QdrantVectorStore.from_existing_collection(
    embedding=embeddings,
    url="http://localhost:6333",
    collection_name="ragify_collection",
)


# Get user question
user_query = input("\nAsk something: ")


# Retrieve relevant documents
search_results = vector_db.similarity_search(
    query=user_query,
    k=3
)


# Build context
context = "\n\n".join([
    f"Page Content: {result.page_content}\n"
    f"Page Number: {result.metadata.get('page_label', 'Unknown')}\n"
    f"File Location: {result.metadata.get('source', 'Unknown')}"
    for result in search_results
])


# System prompt
system_prompt = """
You are RAGify, an intelligent AI assistant.

Answer the user's question using ONLY the provided context.

Rules:
1. Do not use outside knowledge.
2. Do not make up information.
3. If the answer is not in the context, say:
   "I couldn't find the answer in the provided document."
4. Give clear and simple answers.
5. Answer in the same language as the user's question.

Context:
{context}
"""

final_prompt = system_prompt.format(context=context)


# Initialize Gemini LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-3.8-flash",
    temperature=0.3,
    google_api_key=api_key
)



# Generate answer
response = llm.invoke(
    final_prompt + "\n\nUser Question: " + user_query
)

# Display answer
print("\n========== RAGify Answer ==========\n")

if isinstance(response.content, list):
    for item in response.content:
        if item.get("type") == "text":
            print(item["text"])
else:
    print(response.content)


# Display source citations
print("\n========== Sources ==========\n")

for result in search_results:
    page = result.metadata.get("page_label", "Unknown")
    source = result.metadata.get("source", "Unknown")

    print(f"PDF: {source}")
    print(f"Page: {page}")
    print("-" * 40)

