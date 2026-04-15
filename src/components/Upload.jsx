import React, { useState, useRef, useEffect } from 'react';
import { mockAnalyzeDocument } from '../utils/analyzer';

export default function Upload({ setPage, showToast }) {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'result'
  const [activeStep, setActiveStep] = useState(-1);
  const [result, setResult] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef(null);

  // Lucide icons re-initialize karne ke liye effect
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  }, [status]);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) setFile(selected);
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const processDocument = async () => {
    if (!text.trim() && !file) {
      showToast('⚠️ Please upload a file or paste some text first');
      return;
    }

    setStatus('loading');
    window.scrollTo({ top: document.body.scrollHeight / 2, behavior: 'smooth' });

    const delays = [800, 1200, 1000, 800];
    for (let i = 0; i < 4; i++) {
      setActiveStep(i);
      await sleep(delays[i]);
    }

    const inputText = text.trim() || (file ? file.name : '');
    const analysis = mockAnalyzeDocument(inputText);
    setResult(analysis);
    setStatus('result');

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);
  };

  const saveCase = () => {
    if (!result) return;
    const cases = JSON.parse(localStorage.getItem('nyaySarthiCases') || '[]');
    const newCase = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      ...result
    };
    cases.unshift(newCase);
    localStorage.setItem('nyaySarthiCases', JSON.stringify(cases));
    showToast('✅ Case saved successfully!');
  };

  const newUpload = () => {
    setStatus('idle');
    setText('');
    clearFile();
    setActiveStep(-1);
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="page active" id="page-upload">
      <div className="page-header">
        <span className="section-tag">Step 1 of 1</span>
        <h2>Upload Your Document</h2>
        <p>Upload a PDF/image or paste text from your legal document</p>
      </div>

      <div className="upload-container">
        {status === 'idle' && (
          <div className="upload-card">
            <div 
              className={`file-drop-zone ${isDragOver ? 'drag-over' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}
            >
              <input type="file" ref={fileInputRef} accept=".pdf,.jpg,.jpeg,.png" hidden onChange={handleFileChange} />
              <div className="drop-icon"><i data-lucide="upload-cloud"></i></div>
              <p className="drop-title">Drag & Drop your file here</p>
              <p className="drop-sub">Supports PDF, JPG, PNG</p>
              <button className="browse-btn" type="button">Browse Files</button>
            </div>

            <div className="or-divider"><span>OR</span></div>

            <div className="text-input-area">
              <label htmlFor="textInput">
                <i data-lucide="clipboard-paste"></i>
                Paste document text manually
              </label>
              <textarea 
                id="textInput" 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste the text from your court notice or legal document here...&#10;&#10;Example: IN THE COURT OF METROPOLITAN MAGISTRATE... Case No. 123/2024..."
                rows="8"
              ></textarea>
            </div>

            {file && (
              <div className="file-selected" style={{ display: 'flex' }}>
                <i data-lucide="file-check"></i>
                <span>{file.name}</span>
                <button onClick={(e) => { e.stopPropagation(); clearFile(); }} className="clear-btn"><i data-lucide="x"></i></button>
              </div>
            )}

            <button className="submit-btn" onClick={processDocument}>
              <i data-lucide="sparkles"></i>
              Analyze Document
            </button>
          </div>
        )}

        {status === 'loading' && (
          <div className="loading-overlay" style={{ display: 'flex', position: 'static', marginTop: '20px' }}>
            <div className="loading-card">
              <div className="loading-spinner">
                <div className="spinner-ring"></div>
                <span className="spinner-icon">⚖️</span>
              </div>
              <h3>Analyzing your document...</h3>
              <div className="loading-steps">
                <p className={`load-step ${activeStep === 0 ? 'active' : activeStep > 0 ? 'done' : ''}`}><i data-lucide="scan"></i> Reading document...</p>
                <p className={`load-step ${activeStep === 1 ? 'active' : activeStep > 1 ? 'done' : ''}`}><i data-lucide="brain"></i> Identifying case details...</p>
                <p className={`load-step ${activeStep === 2 ? 'active' : activeStep > 2 ? 'done' : ''}`}><i data-lucide="languages"></i> Translating to simple Hindi...</p>
                <p className={`load-step ${activeStep === 3 ? 'active' : activeStep > 3 ? 'done' : ''}`}><i data-lucide="list-checks"></i> Preparing next steps...</p>
              </div>
            </div>
          </div>
        )}

        {status === 'result' && result && (
          <div className="result-card" style={{ display: 'block' }}>
            <div className="result-header">
              <div className="result-badge">
                <i data-lucide="check-circle-2"></i>
                Analysis Complete
              </div>
              <h2>{result.docType}</h2>
            </div>

            <div className="result-grid">
              <div className="result-item">
                <span className="result-label"><i data-lucide="hash"></i> Case Number</span>
                <span className="result-value">{result.caseNum}</span>
              </div>
              <div className="result-item">
                <span className="result-label"><i data-lucide="landmark"></i> Court</span>
                <span className="result-value">{result.court}</span>
              </div>
              <div className="result-item full-width">
                <span className="result-label"><i data-lucide="calendar"></i> Important Dates</span>
                <span className="result-value">{result.dates}</span>
              </div>
              <div className="result-item full-width highlight-box">
                <span className="result-label"><i data-lucide="message-circle"></i> सरल भाषा में समझें (Hindi Explanation)</span>
                <p className="result-hindi">{result.hindi}</p>
              </div>
              <div className="result-item full-width">
                <span className="result-label"><i data-lucide="footprints"></i> Next Steps</span>
                <ul className="result-steps">
                  {result.steps.map((step, idx) => <li key={idx}>{step}</li>)}
                </ul>
              </div>
            </div>

            <div className="result-actions">
              <button className="action-btn save-btn" onClick={saveCase}>
                <i data-lucide="save"></i> Save Case
              </button>
              <button className="action-btn new-btn" onClick={newUpload}>
                <i data-lucide="plus-circle"></i> New Document
              </button>
              <button className="action-btn cases-btn" onClick={() => setPage('cases')}>
                <i data-lucide="folder-open"></i> View All Cases
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}