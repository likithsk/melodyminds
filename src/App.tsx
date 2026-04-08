/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/landing/Hero';
import Science from './components/landing/Science';
import Demo from './components/landing/Demo';
import GameHub from './components/games/GameHub';
import Dashboard from './components/dashboard/Dashboard';
import CustomCursor from './components/ui/CustomCursor';
import { cn } from './lib/utils';
import { WEBSITE_CHILD_SESSION_LIMIT_SECONDS } from './config/timeLimits';

import LoginPage from './components/auth/LoginPage';

function LandingPage() {
  return (
    <main>
      <Hero />
      <Demo />
      <Science />
    </main>
  );
}

export default function App() {
  const [userType, setUserType] = useState<'child' | 'adult' | null>(null);

  const handleLogin = (type: 'child' | 'adult') => {
    setUserType(type);
  };

  const handleSessionExpired = () => {
    setUserType(null);
  };

  return (
    <Router>
      <AppContent 
        userType={userType} 
        handleLogin={handleLogin}
        onSessionExpired={handleSessionExpired}
      />
    </Router>
  );
}

import KidChatBot from './components/ui/KidChatBot';

function AppContent({
  userType,
  handleLogin,
  onSessionExpired
}: {
  userType: 'child' | 'adult' | null;
  handleLogin: (type: 'child' | 'adult') => void;
  onSessionExpired: () => void;
}) {
  const [accessibility, setAccessibility] = useState({
    dyslexiaFont: false,
    highContrast: false,
    reducedMotion: false
  });
  const [sessionSecondsLeft, setSessionSecondsLeft] = useState(WEBSITE_CHILD_SESSION_LIMIT_SECONDS);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (userType === 'child') {
      setSessionSecondsLeft(WEBSITE_CHILD_SESSION_LIMIT_SECONDS);
    }
  }, [userType]);

  useEffect(() => {
    if (userType !== 'child') return;
    const intervalId = window.setInterval(() => {
      setSessionSecondsLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [userType]);

  useEffect(() => {
    if (userType === 'child' && sessionSecondsLeft === 0) {
      onSessionExpired();
      navigate('/login');
    }
  }, [navigate, onSessionExpired, sessionSecondsLeft, userType]);

  const sessionMinutes = Math.floor(sessionSecondsLeft / 60);
  const sessionSeconds = sessionSecondsLeft % 60;
  const sessionLabel = `${sessionMinutes}:${sessionSeconds.toString().padStart(2, '0')}`;

  // Use a wrapper component to handle navigation
  return (
    <div className={cn(
      "min-h-screen flex flex-col selection:bg-sky/30 selection:text-slate-900 transition-all duration-500",
      accessibility.dyslexiaFont && "font-[Nunito]",
      accessibility.highContrast && "contrast-125 brightness-90"
    )}>
      <CustomCursor disabled={accessibility.reducedMotion} />
      <KidChatBot />
      
      <Navbar 
        onLoginClick={() => navigate('/login')} 
        userType={userType}
        accessibility={accessibility}
        setAccessibility={setAccessibility}
      />

      {userType === 'child' && (
        <div className="fixed right-4 top-24 z-50 rounded-xl bg-slate-900/90 px-4 py-2 text-sm font-bold text-white shadow-lg">
          Session time left: {sessionLabel}
        </div>
      )}
      
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route 
            path="/games" 
            element={userType === 'child' ? <GameHub /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/dashboard" 
            element={userType === 'adult' ? <Dashboard /> : <Navigate to="/login" />} 
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}



import { User } from 'lucide-react';

