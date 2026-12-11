
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from workflow.graph import run_research


# Initialize FastAPI application
app = FastAPI(
    title="ResearchMate AI",
    description="Autonomous Multi-Agent Research Assistant",
    version="2.0.0"
)


# CORS Configuration - Local and Vercel Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://researchmate-ai-three.vercel.app",
        "https://researchmate-ai-git-main-jeevanas-projects-2a66c1aa.vercel.app",
        "https://researchmate-6u1s0sbiu-jeevanas-projects-2a66c1aa.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Research Request Model
class ResearchRequest(BaseModel):
    topic: str = Field(
        min_length=3,
        max_length=500,
        description="Enter a research topic"
    )


# Home Endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to ResearchMate AI!",
        "status": "running",
        "version": "2.0.0"
    }


# Health Check Endpoint
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "ResearchMate AI Backend"
    }


# Multi-Agent Research Endpoint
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
