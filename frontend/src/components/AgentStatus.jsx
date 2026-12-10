import React from "react";
import {
  BrainCircuit,
  Search,
  ChartNoAxesCombined,
  ShieldCheck,
  FileText,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

const agents = [
  {
    name: "Research Planner",
    description: "Creating research questions",
    icon: BrainCircuit,
  },
  {
    name: "Web Researcher",
    description: "Searching web sources",
    icon: Search,
  },
  {
    name: "Analysis Agent",
    description: "Analyzing collected information",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Fact Checker",
    description: "Checking claims against evidence",
    icon: ShieldCheck,
  },
  {
    name: "Report Generator",
    description: "Preparing final research report",
    icon: FileText,
  },
];

function AgentStatus({ loading, completed }) {
  const isActive = loading || completed;

  return (
    <section className="panel agent-panel">
      <div className="panel-heading">
        <div>
          <h3>AI Agent Workflow</h3>
          <p>Multi-agent research pipeline</p>
        </div>

        <span className={`workflow-badge ${loading ? "working" : completed ? "done" : ""}`}>
          {loading ? "Running" : completed ? "Completed" : "Ready"}
        </span>
      </div>

      <div className="agent-list">
        {agents.map((agent, index) => {
          const Icon = agent.icon;

          return (
            <div className="agent-item" key={agent.name}>
              <div className={`agent-icon ${isActive ? "active" : ""}`}>
                <Icon size={19} />
              </div>

              <div className="agent-info">
                <h4>{agent.name}</h4>
                <p>{agent.description}</p>
              </div>

              <div className="agent-indicator">
                {completed ? (
                  <CheckCircle2 size={19} className="completed-icon" />
                ) : loading ? (
                  index === 0 ? (
                    <LoaderCircle size={19} className="loading-icon" />
                  ) : (
                    <span className="pending-dot"></span>
                  )
                ) : (
                  <span className="pending-dot"></span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="workflow-footer">
        <span className="workflow-footer-dot"></span>
        {loading
          ? "Research workflow is executing. Please wait..."
          : completed
          ? "All workflow stages returned successfully."
          : "Your AI research team is ready to start."}
      </div>
    </section>
  );
}

export default AgentStatus;