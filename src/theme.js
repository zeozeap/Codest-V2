import { createTheme, alpha } from '@mui/material/styles';

export const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: mode === 'dark' ? '#3B82F6' : '#2563EB',
      light: '#60A5FA',
      dark: '#1D4ED8',
    },
    secondary: {
      main: '#13AA52',
      light: '#34D399',
      dark: '#0D8C42',
    },
    accent: {
      main: '#F59E0B',
    },
    background: {
      default: mode === 'dark' ? '#0A0A0A' : '#F9FAFB',
      paper: mode === 'dark' ? 'rgba(18, 18, 24, 0.7)' : 'rgba(255, 255, 255, 0.7)',
    },
    text: {
      primary: mode === 'dark' ? '#FFFFFF' : '#111827',
      secondary: mode === 'dark' ? '#9CA3AF' : '#4B5563',
    },
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", "SF Mono", monospace',
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.03em',
      fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
      lineHeight: 1.1,
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
      fontSize: { xs: '1.8rem', sm: '2.2rem', md: '3rem' },
    },
  },
  shape: { borderRadius: 24 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '100px',
          padding: '12px 28px',
          backdropFilter: 'blur(20px)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(20px)',
          backgroundColor: mode === 'dark' ? 'rgba(18, 18, 24, 0.5)' : 'rgba(255, 255, 255, 0.5)',
          border: `1px solid ${mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
          borderRadius: '32px',
          transition: 'all 0.3s ease',
        },
      },
    },
  },
});