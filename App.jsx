import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignInPage from './pages/SignInPage';
import LanguageSelection from './pages/LanguageSelection';
import ThankYouPage from './pages/ThankYouPage';
import HomePage from './pages/HomePage';
import Demo from './components/Demo';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen">
            <Routes>
              <Route path="/" element={<SignInPage />} />
              <Route path="/language-selection" element={<LanguageSelection />} />
              <Route path="/thank-you" element={<ThankYouPage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/demo" element={<Demo />} />
            </Routes>
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;