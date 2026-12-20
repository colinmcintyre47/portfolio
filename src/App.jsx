import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import ProjectDetail from "./components/ProjectDetail";
import VitalHive from "./components/VitalHive";
import { ArrowRight, ExtLink, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./components/Icons";
import { projects } from "./data/projects";
import { experience, internships, education, skills, links } from "./data/profile";
import { dims } from "./data/imageSizes";
import { usePageMeta, usePrefersReducedMotion } from "./hooks/usePageMeta";
import "./App.css";

const HOME_TITLE = "Colin McIntyre | Full-stack engineer · React, React Native, Node.js, AWS";
const HOME_DESCRIPTION =
  "Colin McIntyre, full-stack engineer in Toledo, OH. Sole engineer and CTO at Vital Hive (React Native, NestJS, AWS) and front-end engineer at ReleConnect.";

const TAGLINES = ["I ship mobile apps.", "I build APIs.", "I make releases boring."];

/* Scroll to the hash target (e.g. /#experience) or to the top on route change. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/* ───────────────────────── Sections ───────────────────────── */

function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-content">
        <p className="hero-status">
          <span className="hero-status-dot" aria-hidden="true" />
          Open to full-stack and mobile roles
        </p>
        <h1 id="hero-name" className="hero-name">Colin McIntyre</h1>
        <p className="hero-role">
          Full-stack engineer · React, React Native, TypeScript, Node.js, AWS
        </p>
        <p className="hero-description">
          I'm the sole engineer and CTO at Vital Hive, a small healthcare staffing startup, where I
          build and run two mobile apps, an API, and two web portals on AWS. I'm also the primary
          front-end engineer at ReleConnect, a React Native social app.
        </p>
        <p className="hero-tagline">
          <span className="sr-only">{TAGLINES.join(" ")}</span>
          <span aria-hidden="true">
            {reducedMotion ? (
              TAGLINES[0]
            ) : (
              <Typewriter
                words={TAGLINES}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={2200}
              />
            )}
          </span>
        </p>
        <p className="hero-location">Toledo, OH · open to Denver, Columbus, Chicago, or remote</p>
        <div className="hero-cta">
          <ExtLink href={links.resume} className="btn btn-primary">
            <FileIcon size={16} />
            Resume (PDF)
          </ExtLink>
          <a href={`mailto:${links.email}`} className="btn btn-outline">
            <MailIcon size={16} />
            Email me
          </a>
          <ExtLink href={links.github} className="btn btn-ghost">
            <GitHubIcon size={16} />
            GitHub
          </ExtLink>
          <ExtLink href={links.linkedin} className="btn btn-ghost">
            <LinkedInIcon size={16} />
            LinkedIn
          </ExtLink>
        </div>
      </div>
      <div className="hero-decoration" aria-hidden="true">
        <div className="hero-ring hero-ring-1" />
        <div className="hero-ring hero-ring-2" />
        <div className="hero-ring hero-ring-3" />
      </div>
    </section>
  );
}

function SectionHeader({ id, label, title, subtitle }) {
  return (
    <div className="section-header">
      <p className="section-label">{label}</p>
      <h2 id={id} className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

function ExperienceCard({ job }) {
  return (
    <article className="exp-card">
      <header className="exp-card-header">
        <div>
          <h3 className="exp-role">
            {job.role} <span className="exp-at">·</span> <span className="exp-company">{job.company}</span>
          </h3>
          <p className="exp-meta">{job.meta}</p>
        </div>
        <p className="exp-dates">{job.dates}</p>
      </header>
      <p className="exp-summary">{job.summary}</p>
      {job.stats && (
        <ul className="stat-row" aria-label={`${job.company} results`}>
          {job.stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      )}
      <ul className="exp-bullets">
        {job.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <ul className="tag-list" aria-label="Stack">
        {job.stack.map((t) => (
          <li key={t} className="tag">{t}</li>
        ))}
      </ul>
      {job.caseStudy && (
        <Link to={job.caseStudy} className="text-link">
          Read the Vital Hive case study <ArrowRight />
        </Link>
      )}
    </article>
  );
}

function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <SectionHeader id="experience-title" label="Experience" title="Where I work" subtitle="About two years of production experience, most recent first." />
      <div className="exp-list">
        {experience.map((job) => (
          <ExperienceCard key={job.id} job={job} />
        ))}
      </div>
      <div className="exp-compact">
        <h3 className="exp-compact-title">Earlier</h3>
        <ul>
          {internships.map((i) => (
            <li key={i.company}>
              <span className="exp-compact-role">
                {i.role}, <strong>{i.company}</strong>
              </span>
              <span className="exp-compact-dates">{i.dates}</span>
              <span className="exp-compact-line">{i.line}</span>
            </li>
          ))}
          <li>
            <span className="exp-compact-role">
              {education.degree}, <strong>{education.school}</strong>
            </span>
            <span className="exp-compact-dates">{education.date}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <SectionHeader id="work-title" label="Featured work" title="Things I've built" />

      <Link to="/vital-hive" className="featured-card">
        <div className="featured-card-body">
          <p className="featured-kicker">Case study · Professional work</p>
          <h3 className="featured-title">Vital Hive</h3>
          <p className="featured-desc">
            A healthcare staffing platform I build and run as the sole engineer: two React Native
            apps, a NestJS API, and two React portals on AWS. The case study covers architecture,
            releases, testing, and security hardening.
          </p>
          <ul className="tag-list">
            {["React Native", "NestJS", "PostgreSQL", "AWS", "GitHub Actions"].map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>
          <span className="text-link">
            Read the case study <ArrowRight />
          </span>
        </div>
      </Link>

      <h3 className="subsection-title">Personal projects</h3>
      <ul className="project-grid">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link to={`/${project.slug}`} className="project-card-link">
              <article className="project-card">
                <div className="project-card-image">
                  <img
                    src={project.cardImg}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    {...dims(project.cardImg)}
                  />
                </div>
                <div className="project-card-body">
                  <h4 className="project-card-title">{project.title}</h4>
                  <p className="project-card-desc">{project.shortDescription}</p>
                  <ul className="tag-list">
                    {project.tech.slice(0, 4).map((t) => (
                      <li key={t} className="tag">{t}</li>
                    ))}
                    {project.tech.length > 4 && (
                      <li className="tag tag-more">+{project.tech.length - 4}</li>
                    )}
                  </ul>
                </div>
              </article>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <SectionHeader id="skills-title" label="Skills" title="What I work with" />
      <dl className="skills-grid">
        {skills.map((g) => (
          <div key={g.group} className="skills-group">
            <dt>{g.group}</dt>
            <dd>{g.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <SectionHeader
        id="contact-title"
        label="Contact"
        title="Let's talk"
        subtitle="I'm looking for full-stack or mobile roles, ideally in Denver, Columbus, Chicago, or remote. Email is the fastest way to reach me."
      />
      <div className="hero-cta">
        <a href={`mailto:${links.email}`} className="btn btn-primary">
          <MailIcon size={16} />
          {links.email}
        </a>
        <ExtLink href={links.linkedin} className="btn btn-ghost">
          <LinkedInIcon size={16} />
          LinkedIn
        </ExtLink>
        <ExtLink href={links.github} className="btn btn-ghost">
          <GitHubIcon size={16} />
          GitHub
        </ExtLink>
        <ExtLink href={links.resume} className="btn btn-ghost">
          <FileIcon size={16} />
          Resume (PDF)
        </ExtLink>
      </div>
    </section>
  );
}

function HomePage() {
  usePageMeta({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" });
  return (
    <>
      <Hero />
      <Experience />
      <Work />
      <Skills />
      <Contact />
    </>
  );
}

function NotFound() {
  usePageMeta({ title: "Page not found | Colin McIntyre", description: HOME_DESCRIPTION, path: "/" });
  return (
    <div className="project-detail">
      <h1 className="project-detail-title">Page not found</h1>
      <p className="detail-text">
        That page doesn't exist. <Link to="/" className="inline-link">Go to the home page</Link>.
      </p>
    </div>
  );
}

/* ───────────────────────── App Shell ───────────────────────── */
const NAV = [
  { hash: "experience", label: "Experience" },
  { hash: "work", label: "Work" },
  { hash: "skills", label: "Skills" },
  { hash: "contact", label: "Contact" },
];

function AppContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);

  return (
    <div className="app">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="ambient-bg" aria-hidden="true" />

      <header className="navbar">
        <nav className="navbar-inner" aria-label="Main">
          <Link to="/" className="nav-logo" aria-label="Colin McIntyre, home">
            CM<span className="nav-logo-dot">.</span>
          </Link>

          <button
            type="button"
            className={`nav-hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            <span />
            <span />
            <span />
          </button>

          <ul id="nav-links" className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            {NAV.map((n) => (
              <li key={n.hash}>
                <Link to={{ pathname: "/", hash: `#${n.hash}` }}>{n.label}</Link>
              </li>
            ))}
            <li>
              <ExtLink href={links.resume}>Resume</ExtLink>
            </li>
            <li>
              <ExtLink href={links.github} className="nav-icon-link" aria-label="GitHub profile">
                <GitHubIcon size={20} />
                <span className="nav-icon-text" aria-hidden="true">GitHub</span>
              </ExtLink>
            </li>
            <li>
              <ExtLink href={links.linkedin} className="nav-icon-link" aria-label="LinkedIn profile">
                <LinkedInIcon size={20} />
                <span className="nav-icon-text" aria-hidden="true">LinkedIn</span>
              </ExtLink>
            </li>
          </ul>
        </nav>
      </header>

      <main className="main" id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vital-hive" element={<VitalHive />} />
          {projects.map((p) => (
            <Route key={p.slug} path={`/${p.slug}`} element={<ProjectDetail slug={p.slug} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-credit">© {new Date().getFullYear()} Colin McIntyre · Toledo, OH</p>
          <div className="footer-links">
            <a href={`mailto:${links.email}`}>Email</a>
            <ExtLink href={links.linkedin}>LinkedIn</ExtLink>
            <ExtLink href={links.github}>GitHub</ExtLink>
            <ExtLink href={links.resume}>Resume</ExtLink>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollManager />
      <AppContent />
    </Router>
  );
}
