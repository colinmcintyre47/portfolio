import React from 'react';
import './ProjectPage.css';

function ProjectPage() {
  return (
    <div className="project-page">
      <h2>Capstone Scheduler</h2>
      <p>
        The Capstone Scheduler is a full-stack application designed to manage and organize class schedules.
        It allows users to view and manage available classes, create schedules, and view upcoming course information.
        This project was built as part of my capstone project and utilizes both front-end and back-end technologies.
      </p>

      <h3>Technologies Used:</h3>
      <ul>
        <li>Node.js</li>
        <li>Express.js</li>
        <li>React</li>
        <li>MySQL</li>
        <li>JWT Authentication</li>
        <li>RESTful API</li>
      </ul>

      <h3>Features:</h3>
      <ul>
        <li>Student Data Management</li>
        <li>Course Listing Management</li>
        <li>Class Scheduling</li>
        <li>RESTful API for data handling</li>
      </ul>

      <h3>Front-End Repository:</h3>
      <p>
        The front-end of the application is built using React.js and allows users to interact with the scheduling system via a user-friendly interface.
      </p>
      <a href="https://github.com/colinmcintyre47/capstonesScheduler-frontend" target="_blank" rel="noopener noreferrer">
        View Front-End Code on GitHub
      </a>

      <h3>Back-End Repository:</h3>
      <p>
        The back-end is built with Node.js and Express.js, handling the data storage and retrieval from a MySQL database. It provides the API endpoints for class management and scheduling.
      </p>
      <a href="https://github.com/colinmcintyre47/capstonesScheduler-backend" target="_blank" rel="noopener noreferrer">
        View Back-End Code on GitHub
      </a>

      <h3>Code Examples:</h3>

      <h4>Front-End Code Example (React Component)</h4>
      <pre>
        <code>
{`// Fetching course listings using React hooks and displaying them
import React, { useState, useEffect } from 'react';

function CourseList() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8024/api/listings')
      .then(response => response.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div>
      <h3>Available Courses</h3>
      <ul>
        {courses.map(course => (
          <li key={course.course_num}>
            {course.course_name}: {course.course_description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CourseList;
`}
        </code>
      </pre>

      <h4>Back-End Code Example (Node.js with Express)</h4>
      <pre>
        <code>
{`// Example of an Express route for creating a new student listing
const express = require('express');
const uuid = require('uuid');
const mysql = require('mysql');

const app = express();
app.use(express.json());

// Database connection setup
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'capstone',
});

db.connect((err) => {
  if (err) throw err;
  console.log('Database connected');
});

// POST route for creating a new student listing
app.post('/api/listings', (req, res) => {
  const { student_name, student_major, student_catalog_year, student_classes } = req.body;
  const newStudentId = uuid.v4();

  const query = 'INSERT INTO student (id, student_name, student_major, student_catalog_year, student_classes) VALUES (?, ?, ?, ?, ?)';
  db.query(query, [newStudentId, student_name, student_major, student_catalog_year, JSON.stringify(student_classes)], (err, result) => {
    if (err) {
      res.status(500).send('Error inserting data');
    } else {
      res.status(201).json({ id: newStudentId, student_name, student_major, student_catalog_year, student_classes });
    }
  });
});

// Start server
app.listen(8024, () => {
  console.log('Server running on http://localhost:8024');
});
`}
        </code>
      </pre>

      <p>
        For more details, visit the <a href="https://github.com/colinmcintyre47?tab=repositories" target="_blank">GitHub repository</a>.
      </p>
    </div>
  );
}

export default ProjectPage;
