
from typing import TypedDict, List
from langgraph.graph import StateGraph, START, END

from tools.web_search import search_web
from agents.researcher import analyze_research
from langchain_openai import ChatOpenAI
import os
from dotenv import load_dotenv

load_dotenv()

llm = ChatOpenAI(
    model="openrouter/free",
    openai_api_key=os.getenv("OPENROUTER_API_KEY"),
    openai_api_base="https://openrouter.ai/api/v1",
    max_retries=3,
    timeout=60
)


# Shared state between agents
class ResearchState(TypedDict):
    topic: str
    questions: List[str]
    sources: list
    analysis: str
    verified_findings: str
    report: str


# Agent 1: Research Planner
def planner_agent(state: ResearchState):

    prompt = f"""
    You are a research planning agent.

    Topic: {state['topic']}

    Create 4 focused research questions.
    Return only numbered questions.
    """

    response = llm.invoke(prompt)

    return {"questions": [response.content]}


# Agent 2: Web Researcher
def researcher_agent(state: ResearchState):

    print("Researcher Agent: Searching web...")

    queries = state["questions"][0]

    sources = search_web(
        state["topic"] + " " + queries
    )

    return {"sources": sources}


# Agent 3: Analysis Agent
def analysis_agent(state: ResearchState):

    print("Analysis Agent: Analyzing sources...")

    analysis = analyze_research(
        state["topic"],
        state["sources"]
    )

    return {"analysis": analysis}


# Agent 4: Fact Checker
def fact_checker_agent(state: ResearchState):

    print("Fact Checker Agent: Checking evidence...")

    prompt = f"""
    Check the following research report against the sources.

    Report:
    {state['analysis']}

    Sources:
    {state['sources']}

    Identify unsupported claims, missing evidence,
    and inconsistencies. Do not invent facts.
    """

    response = llm.invoke(prompt)

    return {"verified_findings": response.content}


# Agent 5: Report Generator
def report_agent(state: ResearchState):

    print("Report Generator: Creating final report...")

    prompt = f"""
    Create a professional research report.

    Topic: {state['topic']}

    Analysis:
    {state['analysis']}

    Fact Checker Findings:
    {state['verified_findings']}

    Sources:
    {state['sources']}

    Include:
    1. Introduction
    2. Key Findings
    3. Benefits
    4. Challenges
    5. Future Scope
    6. Conclusion
    7. References with source URLs

    Do not present unsupported claims as facts.
    """

    response = llm.invoke(prompt)

    return {"report": response.content}


# Build LangGraph workflow
builder = StateGraph(ResearchState)

builder.add_node("planner", planner_agent)
builder.add_node("researcher", researcher_agent)
builder.add_node("analyzer", analysis_agent)
builder.add_node("fact_checker", fact_checker_agent)
builder.add_node("report_generator", report_agent)

builder.add_edge(START, "planner")
builder.add_edge("planner", "researcher")
builder.add_edge("researcher", "analyzer")
builder.add_edge("analyzer", "fact_checker")
builder.add_edge("fact_checker", "report_generator")
builder.add_edge("report_generator", END)

research_graph = builder.compile()


def run_research(topic: str):

    initial_state = {
        "topic": topic,
        "questions": [],
        "sources": [],
        "analysis": "",
        "verified_findings": "",
        "report": ""
    }

    return research_graph.invoke(initial_state)
