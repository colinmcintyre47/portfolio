import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import ProjectPage from "./components/ProjectPage";
import ProjectExpense from "./components/ProjectExpense";
import ProjectRunSync from "./components/ProjectRunSync";
import { projects } from "./data/projects";
import "./App.css";

/* ── scroll to top on route change ── */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

/* ───────────────────────── Home Page ───────────────────────── */
function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content hero-animate">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">Colin McIntyre.</h1>
          <h2 className="hero-tagline">
            <Typewriter
              words={[
                "I build things for the web.",
                "Full-stack developer.",
                "Creative problem solver.",
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={2500}
            />
          </h2>
          <p className="hero-description">
            I'm a software engineer specializing in React Native and TypeScript,
            currently building production apps at a Columbus startup. I like
            hard problems and shipping things that actually get used.
          </p>
          <div className="hero-cta">
            <a
              href="/ColinMac-Resume.docx"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 1v10M4 7l4 4 4-4M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Resume
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </div>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          <div className="hero-ring hero-ring-1" />
          <div className="hero-ring hero-ring-2" />
          <div className="hero-ring hero-ring-3" />
        </div>
      </section>

      {/* Projects */}
      <section className="projects" id="projects">
        <div>
          <div className="section-header hero-animate">
            <span className="section-label">Portfolio</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Some things I've built.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, i) => (
              <div key={project.slug} className="hero-animate" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
                <Link to={`/${project.slug}`} className="project-card-link">
                  <article className="project-card">
                    <div className="project-card-image">
                      {project.img ? (
                        <img src={project.img} alt={`${project.title} screenshot`} />
                      ) : (
                        <div className="project-card-placeholder">
                          <span>{project.title.split(" ").map(w => w[0]).join("")}</span>
                        </div>
                      )}
                      <div className="project-card-overlay">
                        <span className="project-card-view">
                          View Project
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="project-card-body">
                      <h3 className="project-card-title">{project.title}</h3>
                      <p className="project-card-desc">
                        {project.shortDescription}
                      </p>
                      <div className="project-card-tags">
                        {project.tech.slice(0, 4).map((t) => (
                          <span key={t} className="tag">{t}</span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="tag tag-more">+{project.tech.length - 4}</span>
                        )}
                      </div>
                    </div>
                  </article>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


/* ───────────────────────── App Shell ───────────────────────── */
function AppContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <div className="app">
      <div className="ambient-bg" aria-hidden="true" />

      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="nav-logo">
            CM<span className="nav-logo-dot">.</span>
          </Link>

          <button
            className={`nav-hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            <li>
              <NavLink to="/" end>Home</NavLink>
            </li>
            <li>
              <a href="/#projects">Projects</a>
            </li>
            <li>
              <a href="/ColinMac-Resume.docx" target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
            <li>
              <a
                href="https://github.com/colinmcintyre47"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-icon-link"
                aria-label="GitHub"
              >
                <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/colin-mcintyre-896b53212"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-icon-link"
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/capstone-scheduler" element={<ProjectPage />} />
          <Route path="/automated-expense-tracker" element={<ProjectExpense />} />
          <Route path="/runsync" element={<ProjectRunSync />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-credit">
            Designed &amp; built by Colin McIntyre
          </p>
          <div className="footer-links">
            <a href="https://github.com/colinmcintyre47" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/in/colin-mcintyre-896b53212" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
