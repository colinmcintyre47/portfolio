import React from 'react';
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom';
import './App.css';
import ProjectPage from './components/ProjectPage'; // Import your new project page

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>Welcome to My Portfolio</h1>
          <p>Hello! I’m Colin, a software developer.</p>
          <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
            Download My Resume
          </a>
        </header>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/capstone-scheduler">Capstone Scheduler</Link></li>
            {/* Add other project links here */}
          </ul>
        </nav>
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <section>
                  <h2>Projects</h2>
                  <div className="project">
                    <h3>Capstone Scheduler</h3>
                    <p>
                      A class scheduling app that manages student class listings.
                    </p>
                    <Link to="/capstone-scheduler">View Project</Link>
                  </div>
                  {/* Add more projects here */}
                </section>
              }
            />
            <Route path="/capstone-scheduler" element={<ProjectPage />} />
          </Routes>
        </main>
        <footer>
        <p>Connect with me on: </p>
          <ul>
            <li><a href="https://github.com/colinmcintyre47" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/colin-mcintyre-896b53212/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </footer>
      </div>
    </Router>
  );
}

export default App;
