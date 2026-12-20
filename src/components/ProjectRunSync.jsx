import React, { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

const project = projects[0]; // RunSync

export default function ProjectRunSync() {
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="project-detail hero-animate">
      <Link to="/" className="back-link">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Projects
      </Link>

      <div className="project-detail-header">
        <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-desc">{project.description}</p>

        <div className="project-detail-tags">
          {project.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div className="project-detail-links">
          <a href={project.repoFront} target="_blank" rel="noopener noreferrer" className="project-repo-link">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            GitHub Repo
          </a>
        </div>
      </div>

      <div className="detail-section">
        <h2 className="detail-section-title">Key Features</h2>
        <div className="feature-list">
          {project.features.map((feature, i) => (
            <div key={i} className="feature-item">
              <span className="feature-bullet" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-section">
        <h2 className="detail-section-title">Technical Highlights</h2>
        <div className="code-tabs-wrapper">
          <div className="code-tabs-nav">
            {project.code.map((tab, i) => (
              <button
                key={i}
                className={`code-tab-btn ${i === activeTab ? "code-tab-btn-active" : ""}`}
                onClick={() => setActiveTab(i)}
              >
                <span className="code-tab-num">0{i + 1}</span>
                {tab.label}
              </button>
            ))}
          </div>
          <p className="code-tab-description">{project.code[activeTab].description}</p>
          <div className="code-block-wrapper">
            <div className="code-block-header">
              <span className="code-block-label">{project.code[activeTab].file}</span>
              <div className="code-block-dots">
                <span /><span /><span />
              </div>
            </div>
            <pre className="code-block-content">
              <code>{project.code[activeTab].snippet}</code>
            </pre>
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h2 className="detail-section-title">Screenshots</h2>
        <div className="screenshot-gallery">
          <div className="screenshot-main">
            <img
              src={project.screenshots[activeImg].src}
              alt={project.screenshots[activeImg].caption}
            />
            <p className="screenshot-caption">{project.screenshots[activeImg].caption}</p>
          </div>
          <div className="screenshot-thumbs">
            {project.screenshots.map((s, i) => (
              <button
                key={i}
                className={`screenshot-thumb ${i === activeImg ? "screenshot-thumb-active" : ""}`}
                onClick={() => setActiveImg(i)}
                aria-label={s.caption}
              >
                <img src={s.src} alt={s.caption} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
