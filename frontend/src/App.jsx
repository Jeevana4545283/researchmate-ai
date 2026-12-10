
import React, { useState } from "react";
import axios from "axios";

import {
  Sparkles,
  Activity,
  Clock3,
  Zap,
} from "lucide-react";

import Navbar from "./components/Navbar";
import ResearchForm from "./components/ResearchForm";
import AgentStatus from "./components/AgentStatus";
import ResearchReport from "./components/ResearchReport";

import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [lastTopic, setLastTopic] = useState("");

  const handleResearch = async (topic) => {
    setLoading(true);
    setError("");
    setResult(null);
    setLastTopic(topic);

    try {
      const response = await axios.post(
        `${API_URL}/research`,
        { topic },
        { timeout: 300000 }
      );

      setResult(response.data);

    } catch (err) {
      console.error("Research Error:", err);

      const message =
        err.response?.data?.detail ||
        (err.code === "ECONNABORTED"
          ? "Research request timed out. Please try again."
          : "Unable to connect to ResearchMate AI. Check your backend.");

      setError(
        typeof message === "string"
          ? message
          : JSON.stringify(message)
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">

      <Navbar />

      <main className="main-content">

        {/* Welcome Section */}
        <div className="welcome-row">
          <div>
            <div className="welcome-eyebrow">
              <Sparkles size={15} />
              INTELLIGENT RESEARCH PLATFORM
            </div>

            <h2>
              Welcome to your research workspace.
            </h2>

            <p>
              Discover insights, explore ideas and generate
              evidence-based research reports.
            </p>
          </div>

          <div className="system-card">
            <Activity size={18} />

            <div>
              <span>System Status</span>

              <strong>
                {loading ? "Processing" : "Operational"}
              </strong>
            </div>
          </div>
        </div>

        {/* Research Input */}
        <ResearchForm
          onResearch={handleResearch}
          loading={loading}
        />

        {/* Dashboard Stats */}
        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">
              <Zap size={19} />
            </div>

            <div>
              <span>AI Powered</span>
              <strong>Multi-Agent</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Activity size={19} />
            </div>

            <div>
              <span>Research Engine</span>
              <strong>Web + AI Analysis</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Clock3 size={19} />
            </div>

            <div>
              <span>Research Status</span>

              <strong>
                {loading
                  ? "In Progress"
                  : result
                  ? "Completed"
                  : "Ready"}
              </strong>
            </div>
          </div>

        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <strong>Research Failed</strong>

            <p>{error}</p>

            <button
              onClick={() => handleResearch(lastTopic)}
              disabled={loading}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Main Workspace */}
        <div className="workspace-grid">

          <div className="left-column">

            <AgentStatus
              loading={loading}
              completed={Boolean(result && !loading)}
            />

            {result && (
              <div className="panel analysis-panel">

                <h3>Analysis Overview</h3>

                <p>
                  Your research topic has been analyzed using
                  multiple sources and reviewed by the
                  fact-checking stage.
                </p>

                <div className="analysis-stat">
                  <span>Sources collected</span>
                  <strong>{result.total_sources}</strong>
                </div>

                <div className="analysis-stat">
                  <span>Research plan generated</span>

                  <strong>
                    {result.research_questions?.length
                      ? "Yes"
                      : "No"}
                  </strong>
                </div>

                <div className="analysis-stat">
                  <span>Final report</span>

                  <strong>
                    {result.final_report
                      ? "Ready"
                      : "Unavailable"}
                  </strong>
                </div>

              </div>
            )}

          </div>

          <div className="right-column">

            {/* Loading State */}
            {loading && (
              <div className="loading-banner">

                <div className="loading-orb">
                  <Sparkles size={22} />
                </div>

                <div>
                  <h3>
                    ResearchMate AI is working...
                  </h3>

                  <p>
                    Our AI agents are searching,
                    analyzing and verifying information.
                    This may take a few minutes.
                  </p>
                </div>

              </div>
            )}

            {/* Research Report */}
            <ResearchReport result={result} />

          </div>

        </div>

        {/* Footer */}
        <footer className="app-footer">

          <p>
            <Sparkles size={14} />

            ResearchMate AI · Built with React,
            FastAPI, LangGraph and OpenRouter
          </p>

          <span>
            AI-generated research should be independently verified.
          </span>

        </footer>

      </main>

    </div>
  );
}

export default App;
