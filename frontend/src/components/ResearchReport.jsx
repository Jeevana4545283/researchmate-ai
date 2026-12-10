import React from "react";
import ReactMarkdown from "react-markdown";
import {
  FileText,
  Copy,
  Download,
  ExternalLink,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

function ResearchReport({ result }) {
  if (!result) {
    return (
      <section className="panel empty-report">
        <div className="empty-icon">
          <BookOpen size={34} />
        </div>

        <h3>Your research report will appear here</h3>

        <p>
          Enter a topic above to let your AI research team
          discover information and generate a detailed report.
        </p>
      </section>
    );
  }

  const report = result.final_report || result.report || "";

  const sources = result.sources || [];

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(report);
      alert("Research report copied!");
    } catch {
      alert("Unable to copy. Please select the report manually.");
    }
  };

  const downloadReport = () => {
    const content = [
      `# ${result.topic}`,
      "",
      report,
      "",
      "## Sources",
      ...sources.map(
        (source, index) =>
          `${index + 1}. ${source.title || "Source"} - ${source.url}`
      ),
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/markdown;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "ResearchMate-Research-Report.md";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="panel report-panel">
      <div className="panel-heading report-heading">
        <div>
          <div className="report-label">
            <FileText size={16} />
            GENERATED RESEARCH
          </div>

          <h2>{result.topic}</h2>
        </div>

        <span className="success-label">
          <CheckCircle2 size={15} />
          Complete
        </span>
      </div>

      <div className="report-metrics">
        <div>
          <strong>{result.total_sources ?? sources.length}</strong>
          <span>Sources Found</span>
        </div>

        <div>
          <strong>{result.research_questions?.length ?? 0}</strong>
          <span>Question Groups</span>
        </div>

        <div>
          <strong>5</strong>
          <span>Workflow Agents</span>
        </div>
      </div>

      <div className="report-actions">
        <button onClick={copyReport}>
          <Copy size={16} />
          Copy Report
        </button>

        <button onClick={downloadReport}>
          <Download size={16} />
          Download MD
        </button>
      </div>

      {result.research_questions?.length > 0 && (
        <div className="report-questions">
          <h3>Research Plan</h3>

          {result.research_questions.map((question, index) => (
            <pre key={index}>{question}</pre>
          ))}
        </div>
      )}

      <div className="markdown-report">
        <ReactMarkdown>{report}</ReactMarkdown>
      </div>

      {sources.length > 0 && (
        <div className="source-section">
          <h3>
            <BookOpen size={19} />
            Research Sources ({sources.length})
          </h3>

          <div className="source-list">
            {sources.map((source, index) => (
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="source-card"
                key={source.id || source.url || index}
              >
                <div>
                  <span>Source {index + 1}</span>
                  <h4>{source.title || source.url}</h4>
                  <p>{source.url}</p>
                </div>

                <ExternalLink size={17} />
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default ResearchReport;