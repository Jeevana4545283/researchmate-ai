
import React from "react";
import {
  BrainCircuit,
  Code2,
  Sparkles
} from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Brand Section */}
      <div className="brand">

        <div className="brand-icon">
          <BrainCircuit size={25} />
        </div>

        <div className="brand-text">
          <h2>
            ResearchMate <span>AI</span>
          </h2>

          <p>Autonomous Research Workspace</p>
        </div>

      </div>

      {/* Right Navigation */}
      <div className="nav-right">

        <div className="online-status">
          <span className="status-dot"></span>
          AI System Ready
        </div>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="github-link"
          aria-label="GitHub"
        >
          <Code2 size={20} />
        </a>

        <div className="profile-icon">
          <Sparkles size={19} />
        </div>

      </div>

    </nav>
  );
}

export default Navbar;
