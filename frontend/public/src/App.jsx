import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Protanopia from './pages/Protanopia';
import Deuteranopia from './pages/Deuteranopia';
import Tritanopia from './pages/Tritanopia';
import TestPage from './pages/TestPage';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDark);
  }, []);

  return (
    <div className={darkMode ? 'dark-mode' : 'light-mode'}>
      <Router>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/protanopia" element={<Protanopia />} />
          <Route path="/deuteranopia" element={<Deuteranopia />} />
          <Route path="/tritanopia" element={<Tritanopia />} />
          <Route path="/test" element={<TestPage />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
