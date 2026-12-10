
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from workflow.graph import run_research

app = FastAPI(
    title="ResearchMate AI",
    description="Autonomous Multi-Agent Research Assistant",
    version="2.0.0"
)

# Frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request model
class ResearchRequest(BaseModel):
    topic: str = Field(min_length=3, max_length=500)


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to ResearchMate AI!",
        "status": "running",
        "version": "2.0.0"
    }


# Health endpoint
@app.get("/health")
def health():
    return {"status": "healthy"}


# Multi-Agent Research endpoint
@app.post("/research")
def research(request: ResearchRequest):

    try:
        topic = request.topic.strip()

        if len(topic) < 3:
            raise HTTPException(
                status_code=400,
                detail="Please enter a valid research topic"
            )

        print("\n================================")
        print("ResearchMate AI Started")
        print("Topic:", topic)
        print("================================")

        # Execute LangGraph workflow
        print("Starting Multi-Agent Workflow...")

        result = run_research(topic)

        print("Multi-Agent Workflow Completed!")

        return {
            "status": "success",
            "topic": topic,
            "total_sources": len(result["sources"]),
            "research_questions": result["questions"],
            "sources": result["sources"],
            "analysis": result["analysis"],
            "fact_checker_findings": result["verified_findings"],
            "final_report": result["report"]
        }

    except HTTPException:
        raise

    except Exception as e:
        print("Research Error:", str(e))

        raise HTTPException(
            status_code=500,
            detail=f"Research failed: {str(e)}"
        )
