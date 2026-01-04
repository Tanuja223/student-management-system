import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

function Landing() {
  return (
    <div className="landing-page">

      {/* NAVBAR */}
      <nav className="landing-navbar navbar navbar-expand-lg navbar-dark">
        <div className="container">
         <span className="navbar-brand landing-brand">
  Student Management System
</span>

          <div className="ms-auto landing-nav-buttons">
            <Link to="/home" className="btn mx-2">
              Home
            </Link>
            <Link to="/create" className="btn">
              Add Student
            </Link>
          </div>
        </div>
      </nav>

      {/* BACKGROUND IMAGE SECTION */}
      <div className="landing-hero">
        <div className="landing-content text-center">
          <h2>Welcome to Student Management System</h2>

          <Link to="/home" className="btn landing-view-btn mt-3">
            View Students
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Landing;
