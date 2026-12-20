import React, { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getProject } from "../data/projects";
import { dims } from "../data/imageSizes";
import { usePageMeta } from "../hooks/usePageMeta";
import { ArrowLeft, ExtLink, GitHubIcon } from "./Icons";

export function CodeTabs({ excerpts, idBase }) {
  const visible = excerpts.filter((c) => !c.hidden);
  const [active, setActive] = useState(0);
  if (visible.length === 0) return null;
  const current = visible[active];

  const onKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (active + (e.key === "ArrowRight" ? 1 : visible.length - 1)) % visible.length;
    setActive(next);
    document.getElementById(`${idBase}-tab-${next}`)?.focus();
  };

  return (
    <div className="code-tabs-wrapper">
      {visible.length > 1 && (
        <div className="code-tabs-nav" role="tablist" aria-label="Code excerpts" onKeyDown={onKeyDown}>
          {visible.map((tab, i) => (
            <button
              key={tab.label}
              id={`${idBase}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${idBase}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={`code-tab-btn ${i === active ? "code-tab-btn-active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="code-tab-num" aria-hidden="true">0{i + 1}</span>
              {tab.label}
            </button>
          ))}
        </div>
      )}
      <div
        id={`${idBase}-panel`}
        role={visible.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={visible.length > 1 ? `${idBase}-tab-${active}` : undefined}
      >
        {visible.length === 1 && <h3 className="code-single-title">{current.label}</h3>}
        <p className="code-tab-description">{current.description}</p>
        <figure className="code-block-wrapper">
          <figcaption className="code-block-header">
            <span className="code-block-label">{current.file}</span>
            {current.note && <span className="code-block-note">{current.note}</span>}
          </figcaption>
          {/* tabIndex lets keyboard users scroll long lines horizontally */}
          <pre className="code-block-content" tabIndex={0} aria-label={`Code: ${current.label}`}>
            <code>{current.snippet}</code>
          </pre>
        </figure>
      </div>
    </div>
  );
}

function Gallery({ screenshots, title }) {
  const [active, setActive] = useState(0);
  const shot = screenshots[active];
  return (
    <div className="screenshot-gallery">
      <figure className="screenshot-main">
        <img src={shot.src} alt={`${title}: ${shot.caption}`} loading="lazy" decoding="async" {...dims(shot.src)} />
        <figcaption className="screenshot-caption">{shot.caption}</figcaption>
      </figure>
      {screenshots.length > 1 && (
        <div className="screenshot-thumbs">
          {screenshots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className={`screenshot-thumb ${i === active ? "screenshot-thumb-active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Show screenshot: ${s.caption}`}
              aria-pressed={i === active}
            >
              <img src={s.thumb} alt="" loading="lazy" decoding="async" {...dims(s.thumb)} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function BackLink() {
  return (
    <Link to="/#work" className="back-link">
      <ArrowLeft />
      Back to all work
    </Link>
  );
}

export default function ProjectDetail({ slug: slugProp }) {
  const params = useParams();
  const project = getProject(slugProp || params.slug);

  usePageMeta({
    title: project ? `${project.title} | Colin McIntyre` : "Colin McIntyre",
    description: project?.metaDescription || "",
    path: project ? `/${project.slug}` : "/",
  });

  if (!project) return <Navigate to="/" replace />;

  return (
    <article className="project-detail">
      <BackLink />

      <header className="project-detail-header">
        <p className="section-label">Personal project</p>
        <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-desc">{project.shortDescription}</p>
      </header>

      <section className="detail-section" aria-labelledby="what">
        <h2 id="what" className="detail-section-title">What it does</h2>
        <p className="detail-text">{project.whatItDoes}</p>
        {project.deployment && <p className="detail-text">{project.deployment}</p>}
      </section>

      <section className="detail-section" aria-labelledby="role">
        <h2 id="role" className="detail-section-title">My role</h2>
        <p className="detail-text">{project.role}</p>
      </section>

      <section className="detail-section" aria-labelledby="stack">
        <h2 id="stack" className="detail-section-title">Stack</h2>
        <ul className="tag-list">
          {project.tech.map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
        </ul>
      </section>

      <section className="detail-section" aria-labelledby="decisions">
        <h2 id="decisions" className="detail-section-title">Key engineering decisions</h2>
        <ul className="feature-list">
          {project.decisions.map((d) => (
            <li key={d} className="feature-item">{d}</li>
          ))}
        </ul>
      </section>

      {project.limitations?.length > 0 && (
        <section className="detail-section" aria-labelledby="limits">
          <h2 id="limits" className="detail-section-title">Known limitations</h2>
          <ul className="feature-list">
            {project.limitations.map((l) => (
              <li key={l} className="feature-item">{l}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="detail-section" aria-labelledby="code">
        <h2 id="code" className="detail-section-title">Code excerpt</h2>
        <CodeTabs excerpts={project.code} idBase={project.slug} />
      </section>

      <section className="detail-section" aria-labelledby="links">
        <h2 id="links" className="detail-section-title">Links</h2>
        <div className="project-detail-links">
          {project.repos.map((r) => (
            <ExtLink key={r.href} href={r.href} className="project-repo-link">
              <GitHubIcon size={16} />
              {r.label}
            </ExtLink>
          ))}
          {project.demo && (
            <ExtLink href={project.demo} className="project-repo-link">Live demo</ExtLink>
          )}
        </div>
        {!project.demo && <p className="detail-text detail-muted">No public demo. The repo README has setup steps.</p>}
      </section>

      {project.screenshots?.length > 0 && (
        <section className="detail-section" aria-labelledby="shots">
          <h2 id="shots" className="detail-section-title">Screenshots</h2>
          <Gallery screenshots={project.screenshots} title={project.title} />
        </section>
      )}
    </article>
  );
}
