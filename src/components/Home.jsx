import React from 'react';

export default function Home({ setPage }) {
  return (
    <section className="page active" id="page-home">
      <div className="hero">
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>
        <div className="hero-pattern"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <i data-lucide="shield-check"></i>
            <span>Free Legal Assistance for Every Citizen</span>
          </div>

          <h1 className="hero-title">
            न्याय सबके लिए<br/>
            <span className="title-english">Justice for Everyone</span>
          </h1>

          <p className="hero-subtitle">
            Simplifying Legal Documents for Everyone.<br/>
            Upload your court notice, understand it in simple Hindi, and know your next steps.
          </p>

          <div className="hero-buttons">
            <button className="hero-btn btn-primary" onClick={() => setPage('upload')}>
              <i data-lucide="upload-cloud"></i>
              <div className="btn-text">
                <span className="btn-title">Upload Document</span>
                <span className="btn-sub">PDF, Image or Paste Text</span>
              </div>
            </button>

            <button className="hero-btn btn-secondary" onClick={() => setPage('cases')}>
              <i data-lucide="folder-open"></i>
              <div className="btn-text">
                <span className="btn-title">My Cases</span>
                <span className="btn-sub">View saved documents</span>
              </div>
            </button>

            <button className="hero-btn btn-secondary" onClick={() => setPage('help')}>
              <i data-lucide="life-buoy"></i>
              <div className="btn-text">
                <span className="btn-title">Legal Help</span>
                <span className="btn-sub">Courts, Acts & Free Aid</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="section how-it-works">
        <div className="section-header">
          <span className="section-tag">Simple Process</span>
          <h2>How NyaySarthi Works</h2>
          <p>Three easy steps to understand any legal document</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon"><i data-lucide="file-up"></i></div>
            <h3>Upload</h3>
            <p>Upload your court notice, legal document, or paste the text manually</p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon"><i data-lucide="cpu"></i></div>
            <h3>Analyze</h3>
            <p>Our system reads and breaks down the document into simple parts</p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon"><i data-lucide="check-circle"></i></div>
            <h3>Understand</h3>
            <p>Get a plain Hindi explanation with important dates and next steps</p>
          </div>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">25Cr+</span>
          <span className="stat-label">Pending Cases in India</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">78%</span>
          <span className="stat-label">Citizens Need Legal Help</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">Free</span>
          <span className="stat-label">Always & Forever</span>
        </div>
      </div>
    </section>
  );
}