
import os
from pathlib import Path
from dotenv import load_dotenv

from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv(Path(__file__).parent / ".env")

api_key = os.getenv("GOOGLE_API_KEY")

print("API Key Loaded:", bool(api_key))

if not api_key:
    raise ValueError("GOOGLE_API_KEY not found in .env")

llm = ChatGoogleGenerativeAI(
    model="gemini-3.8-flash",
    temperature=0.3,
    google_api_key=api_key
)

try:
    response = llm.invoke(
        "Say hello. Gemini API connection is working."
    )

    print("Gemini API Response:")
    print(response.content)

except Exception as error:
    print("Gemini API Error:")
    print(type(error).__name__)
    print(error)
