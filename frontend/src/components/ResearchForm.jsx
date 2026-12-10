import React, { useState } from "react";
import { Search, Sparkles, ArrowUpRight } from "lucide-react";

function ResearchForm({ onResearch, loading }) {
  const [topic, setTopic] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!topic.trim() || loading) return;

    onResearch(topic.trim());
  };

  return (
    <section className="research-hero">
      <div className="hero-label">
        <Sparkles size={15} />
        YOUR PERSONAL AI RESEARCH TEAM
      </div>

      <h1>
        Research smarter.
        <br />
        <span>Discover deeper.</span>
      </h1>

      <p className="hero-description">
        Enter any research topic. Our AI agents will search the web,
        analyze findings, verify evidence and generate a structured report.
      </p>

      <form className="research-form" onSubmit={handleSubmit}>
        <Search size={21} className="search-icon" />

        <input
          type="text"
          placeholder="What would you like to research today?"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={loading}
          maxLength={500}
        />

        <button
          type="submit"
          disabled={loading || topic.trim().length < 3}
        >
          {loading ? (
            <>
              <span className="button-spinner"></span>
              Researching
            </>
          ) : (
            <>
              Start Research
              <ArrowUpRight size={18} />
            </>
          )}
        </button>
      </form>

      <div className="suggestion-row">
        <span>Try:</span>

        {[
          "Generative AI trends",
          "Cybersecurity in 2026",
          "Future of Cloud Computing",
        ].map((item) => (
          <button
            key={item}
            className="suggestion-chip"
            disabled={loading}
            onClick={() => setTopic(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </section>
  );
}

export default ResearchForm;