import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Team from './pages/Team';
import Contact from './pages/Contact';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import GDPR from './pages/GDPR';
import Documentation from './pages/Documentation';
import ApiReference from './pages/ApiReference';
import Support from './pages/Support';
import Status from './pages/Status';

function App() {
  const [mode, setMode] = useState('dark');

  const theme = useMemo(() => {
    const isDark = mode === 'dark';
    return createTheme({
      palette: {
        mode: mode,
        primary: {
          main: '#3B82F6',
        },
        secondary: {
          main: '#84CC16',
        },
        background: {
          default: isDark ? '#001E2B' : '#f8fafc',
          paper: isDark ? '#0A2647' : '#ffffff',
        },
        text: {
          primary: isDark ? '#ffffff' : '#1a1a1a',
          secondary: isDark ? '#94a3b8' : '#64748b',
        },
        divider: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
      },
      typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
          fontSize: '3.5rem',
          fontWeight: 800,
          lineHeight: 1.2,
        },
        h2: {
          fontSize: '2.5rem',
          fontWeight: 800,
          lineHeight: 1.2,
        },
      },
      shape: {
        borderRadius: 12,
      },
    });
  }, [mode]);

  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          minHeight: '100vh',
          backgroundColor: theme.palette.background.default 
        }}>
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <Box component="main" sx={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home theme={theme} />} />
              <Route path="/projects" element={<Projects theme={theme} />} />
              <Route path="/services" element={<Services theme={theme} />} />
              <Route path="/team" element={<Team theme={theme} />} />
              <Route path="/contact" element={<Contact theme={theme} />} />
              <Route path="/terms" element={<TermsOfService theme={theme} />} />
              <Route path="/privacy" element={<PrivacyPolicy theme={theme} />} />
              <Route path="/cookies" element={<CookiePolicy theme={theme} />} />
              <Route path="/gdpr" element={<GDPR theme={theme} />} />
              <Route path="/docs" element={<Documentation theme={theme} />} />
              <Route path="/api" element={<ApiReference theme={theme} />} />
              <Route path="/support" element={<Support theme={theme} />} />
              <Route path="/status" element={<Status theme={theme} />} />
            </Routes>
          </Box>
          <Footer theme={theme} />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;