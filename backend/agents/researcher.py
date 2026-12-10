
import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

llm = ChatOpenAI(
    model="openrouter/free",
    openai_api_key=os.getenv("OPENROUTER_API_KEY"),
    openai_api_base="https://openrouter.ai/api/v1",
    temperature=0.3,
    max_retries=3,
    timeout=60
)

def analyze_research(topic, sources):

    prompt = f"""
    You are an expert AI research analyst.

    Research Topic: {topic}

    Sources:
    {sources}

    Generate a detailed research report with:

    1. Introduction
    2. Key Findings
    3. Benefits
    4. Challenges
    5. Future Scope
    6. Conclusion

    Use only source-supported information.
    Include source URLs.
    Never invent facts.
    """

    response = llm.invoke(prompt)

    return response.content
