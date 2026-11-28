
import os
import sys
from pathlib import Path
from dotenv import load_dotenv

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_qdrant import QdrantVectorStore


# Load environment variables
load_dotenv(Path(__file__).parent / ".env", override=True)

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    raise ValueError("GOOGLE_API_KEY not found in .env")

sys.stdout.reconfigure(encoding="utf-8")

# Load PDF
pdf_path = Path(__file__).parent / "finalyear.pdf"

loader = PyPDFLoader(file_path=pdf_path)
docs = loader.load()

print(f"Total Pages: {len(docs)}")

# Split documents into chunks
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=400
)

chunks = text_splitter.split_documents(docs)

print(f"Total Chunks: {len(chunks)}")

# Initialize Gemini Embeddings
embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-001",
    google_api_key=api_key
)

# Store documents in Qdrant
vector_store = QdrantVectorStore.from_documents(
    documents=chunks,
    embedding=embeddings,
    url="http://localhost:6333",
    collection_name="ragify_collection",
)

print("Documents successfully stored in Qdrant!")
