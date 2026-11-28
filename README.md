# 🚀 RAGify – AI-Powered PDF Question Answering System

**Chat with your PDF documents using Artificial Intelligence!**

RAGify is an AI-powered Retrieval-Augmented Generation (RAG) application that allows users to interact with PDF documents and get intelligent, context-aware answers.

Instead of manually searching through lengthy documents, RAGify retrieves relevant information from your PDFs and uses Google Gemini to generate meaningful answers based on the retrieved context.

## ✨ Features

- 📄 **PDF Processing:** Load and process PDF documents.
- ✂️ **Text Chunking:** Split documents into smaller, manageable chunks.
- 🧠 **AI Embeddings:** Generate vector embeddings using Google Gemini.
- 🔍 **Semantic Search:** Retrieve relevant information using Qdrant Vector Database.
- 💬 **AI-Powered Q&A:** Ask questions and receive context-aware answers.
- ⚡ **Fast Backend:** API development using FastAPI.
- 🌐 **Modern Frontend:** Interactive user interface built with Next.js.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend logic |
| FastAPI | REST API |
| Next.js | Frontend |
| TypeScript | Type-safe development |
| Google Gemini | LLM and AI embeddings |
| LangChain | Document processing and RAG pipeline |
| Qdrant | Vector database |
| Docker | Running Qdrant locally |

## 🏗️ How It Works

RAGify follows a Retrieval-Augmented Generation workflow:

1. **PDF Loading:** Extract text from PDF documents.
2. **Text Splitting:** Divide extracted text into smaller chunks.
3. **Embedding Generation:** Convert chunks into vector embeddings using Gemini.
4. **Vector Storage:** Store embeddings in Qdrant.
5. **Semantic Retrieval:** Search for relevant chunks based on the user's question.
6. **Answer Generation:** Send retrieved context to Google Gemini to generate an answer.

## 🔄 RAG Architecture

```text
        PDF Document
              |
              v
       PDF Text Loader
              |
              v
       Text Splitter
              |
              v
     Gemini Embeddings
              |
              v
       Qdrant Database
              |
              |
       User Question
              |
              v
       Semantic Search
              |
              v
     Relevant Documents
              |
              v
        Google Gemini
              |
              v
        AI Generated
           Answer
```

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Hasan217-dev/RAGify.git

cd RAGify
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\Activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file and add your Google Gemini API key using the environment variable name configured in your application.

```env
GOOGLE_API_KEY=your_gemini_api_key
```

**Important:** Never commit your `.env` file or expose your API keys publicly.

### 4. Start Qdrant

Make sure Docker Desktop is running, then execute:

```bash
docker run -p 6333:6333 -p 6334:6334 qdrant/qdrant
```

Qdrant dashboard:

```text
http://localhost:6333/dashboard
```

### 5. Start the Backend

From the backend directory:

```bash
python -m uvicorn main:app --reload --port 8000
```

Backend API:

```text
http://127.0.0.1:8000
```

### 6. Start the Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:3000
```

## 🔐 Security

- API keys are stored in environment variables.
- Sensitive configuration files are excluded through `.gitignore`.
- Never expose private credentials in source code or public repositories.

## 🚀 Future Improvements

- [ ] Support for multiple PDF uploads.
- [ ] Chat history and conversation management.
- [ ] Streaming AI responses.
- [ ] Improved document management.
- [ ] User authentication.
- [ ] Deployment to cloud infrastructure.

## 👨‍💻 Developer

**Hasan**

- GitHub: [@Hasan217-dev](https://github.com/Hasan217-dev)
- Project: [RAGify](https://github.com/Hasan217-dev/RAGify)

---

⭐ If you find this project interesting, consider giving it a star!

