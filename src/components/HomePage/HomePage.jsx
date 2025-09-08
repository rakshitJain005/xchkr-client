import React from 'react';
import { useNavigate } from 'react-router-dom';
import "./HomePage.css";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Welcome</h1>
        <p className="subtitle">Choose a portal to continue</p>
        <div className="buttonRow">
          <button className="primary" onClick={() => navigate('/candidate')}>Candidate Login</button>
          <button className="secondary" onClick={() => navigate('/recruiter')}>Recruiter Login</button>
        </div>
      </div>
    </div>
  );
}