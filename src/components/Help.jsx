import React from 'react';

export default function Help() {
  const openLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="page active" id="page-help">
      <div className="page-header">
        <span className="section-tag">Resources</span>
        <h2>Legal Help</h2>
        <p>Official Indian government legal resources — all free for citizens</p>
      </div>

      <div className="help-container">
        <div className="help-section">
          <h3 className="help-section-title"><i data-lucide="globe"></i> Official Portals</h3>
          <div className="help-grid">
            <div className="help-card" onClick={() => openLink('https://ecourts.gov.in')}>
              <div className="help-card-icon" style={{background: '#FF6B35'}}>🏛️</div>
              <div className="help-card-info">
                <h4>eCourts India</h4>
                <p>Check your case status, hearing dates, and court orders online</p>
              </div>
              <i data-lucide="external-link" className="help-arrow"></i>
            </div>

            <div className="help-card" onClick={() => openLink('https://www.indiacode.nic.in')}>
              <div className="help-card-icon" style={{background: '#2563EB'}}>📚</div>
              <div className="help-card-info">
                <h4>India Code</h4>
                <p>Complete database of all Indian Acts, Rules and Regulations</p>
              </div>
              <i data-lucide="external-link" className="help-arrow"></i>
            </div>

            <div className="help-card" onClick={() => openLink('https://nalsa.gov.in')}>
              <div className="help-card-icon" style={{background: '#059669'}}>⚖️</div>
              <div className="help-card-info">
                <h4>NALSA</h4>
                <p>National Legal Services Authority — Free legal aid for eligible citizens</p>
              </div>
              <i data-lucide="external-link" className="help-arrow"></i>
            </div>

            <div className="help-card" onClick={() => openLink('https://doj.gov.in')}>
              <div className="help-card-icon" style={{background: '#7C3AED'}}>🏛️</div>
              <div className="help-card-info">
                <h4>Department of Justice</h4>
                <p>Ministry of Law and Justice — official government portal</p>
              </div>
              <i data-lucide="external-link" className="help-arrow"></i>
            </div>

            <div className="help-card" onClick={() => openLink('https://main.sci.gov.in')}>
              <div className="help-card-icon" style={{background: '#DC2626'}}>⚖️</div>
              <div className="help-card-info">
                <h4>Supreme Court of India</h4>
                <p>Judgments, cause lists and orders from the Supreme Court</p>
              </div>
              <i data-lucide="external-link" className="help-arrow"></i>
            </div>

            <div className="help-card" onClick={() => openLink('https://teletalk.doj.gov.in')}>
              <div className="help-card-icon" style={{background: '#EA580C'}}>📞</div>
              <div className="help-card-info">
                <h4>Tele-Law</h4>
                <p>Get free legal advice via video call at your nearest CSC center</p>
              </div>
              <i data-lucide="external-link" className="help-arrow"></i>
            </div>
          </div>
        </div>

        <div className="help-section">
          <h3 className="help-section-title"><i data-lucide="phone-call"></i> Emergency Helplines</h3>
          <div className="helplines-grid">
            <div className="helpline-card">
              <span className="helpline-num">15100</span>
              <span className="helpline-name">NALSA Legal Aid</span>
            </div>
            <div className="helpline-card">
              <span className="helpline-num">1800-11-0001</span>
              <span className="helpline-name">Women Helpline</span>
            </div>
            <div className="helpline-card">
              <span className="helpline-num">112</span>
              <span className="helpline-name">Police Emergency</span>
            </div>
            <div className="helpline-card">
              <span className="helpline-num">14567</span>
              <span className="helpline-name">Elder Helpline</span>
            </div>
          </div>
        </div>

        <div className="disclaimer-card">
          <i data-lucide="alert-triangle"></i>
          <p><strong>Disclaimer:</strong> NyaySarthi provides general legal information for awareness only. For actual legal advice, please consult a registered lawyer or visit your nearest Legal Aid Center.</p>
        </div>
      </div>
    </section>
  );
}