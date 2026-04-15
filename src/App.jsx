import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Upload from './components/Upload';
import Cases from './components/Cases';
import Help from './components/Help';
import Toast from './components/Toast';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [toastConfig, setToastConfig] = useState({ show: false, message: '' });

  // Page change hone par smooth scroll aur Lucide icons reload karna
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.lucide) {
      setTimeout(() => window.lucide.createIcons(), 100);
    }
  }, [activePage]);

  const showToast = (message) => {
    setToastConfig({ show: true, message });
  };

  const closeToast = () => {
    setToastConfig({ ...toastConfig, show: false });
  };

  return (
    <>
      <Navbar activePage={activePage} setPage={setActivePage} />
      
      <main className="main-content">
        {activePage === 'home' && <Home setPage={setActivePage} />}
        {activePage === 'upload' && <Upload setPage={setActivePage} showToast={showToast} />}
        {activePage === 'cases' && <Cases setPage={setActivePage} showToast={showToast} />}
        {activePage === 'help' && <Help />}
      </main>

      <Toast 
        show={toastConfig.show} 
        message={toastConfig.message} 
        onClose={closeToast} 
      />
    </>
  );
}