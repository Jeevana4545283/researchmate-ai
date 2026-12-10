
import os
from dotenv import load_dotenv
from tavily import TavilyClient

load_dotenv()

api_key = os.getenv("TAVILY_API_KEY")

tavily = TavilyClient(api_key=api_key)

def search_web(query: str):
    response = tavily.search(
        query=query,
        search_depth="advanced",
        max_results=5
    )

    return response.get("results", [])
