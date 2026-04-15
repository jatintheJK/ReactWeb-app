import React, { useState, useEffect } from 'react';

export default function Cases({ setPage, showToast }) {
  const [cases, setCases] = useState([]);

  // Jab bhi component mount ho, localStorage se cases fetch kar lo
  useEffect(() => {
    const savedCases = JSON.parse(localStorage.getItem('nyaySarthiCases') || '[]');
    setCases(savedCases);
  }, []);

  const deleteCase = (id) => {
    const newCases = cases.filter(c => c.id !== id);
    setCases(newCases);
    localStorage.setItem('nyaySarthiCases', JSON.stringify(newCases));
    showToast('🗑️ Case deleted');
  };

  const clearAllCases = () => {
    if (window.confirm('Are you sure you want to delete all saved cases? This cannot be undone.')) {
      localStorage.removeItem('nyaySarthiCases');
      setCases([]);
      showToast('🗑️ All cases cleared');
    }
  };

  const getShortSummary = (summary) => {
    return summary.length > 150 ? summary.substring(0, 150) + '...' : summary;
  };

  return (
    <section className="page active" id="page-cases">
      <div className="page-header">
        <span className="section-tag">Your History</span>
        <h2>My Cases</h2>
        <p>All your saved legal documents in one place</p>
      </div>

      <div className="cases-container">
        {cases.length === 0 ? (
          <div className="empty-state" style={{ display: 'block' }}>
            <div className="empty-icon"><i data-lucide="folder-open"></i></div>
            <h3>No cases yet</h3>
            <p>Upload a document to get started. Your analyzed cases will appear here.</p>
            <button className="submit-btn" onClick={() => setPage('upload')}>
              <i data-lucide="upload-cloud"></i> Upload First Document
            </button>
          </div>
        ) : (
          <>
            <div className="cases-grid" style={{ display: 'grid' }}>
              {cases.map((c) => (
                <div className="case-card" key={c.id}>
                  <div className="case-card-top"></div>
                  <div className="case-card-body">
                    <div className="case-card-header">
                      <span className="case-doc-type">{c.docType.split('(')[0].trim()}</span>
                      <span className="case-date">{c.date}</span>
                    </div>
                    <div className="case-num">{c.caseNum}</div>
                    <div className="case-court">
                      <i data-lucide="landmark" style={{width: '13px', height: '13px', display: 'inline', verticalAlign: 'middle', marginRight: '4px'}}></i>
                      {c.court}
                    </div>
                    <div className="case-summary">{getShortSummary(c.hindi || '')}</div>
                  </div>
                  <div className="case-card-footer">
                    <span className="case-view-btn">
                      <i data-lucide="eye" style={{width: '14px', height: '14px'}}></i> View Details
                    </span>
                    <button className="case-delete-btn" onClick={() => deleteCase(c.id)} title="Delete case">
                      <i data-lucide="trash-2" style={{width: '16px', height: '16px'}}></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="clear-all-area" style={{ display: 'block' }}>
              <button className="clear-all-btn" onClick={clearAllCases}>
                <i data-lucide="trash-2"></i> Clear All Cases
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}