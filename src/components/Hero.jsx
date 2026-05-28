import React from 'react';
import { Box, Typography, Chip, Button, Stack, Grid, alpha, Container } from '@mui/material';
import { motion } from 'framer-motion';
import TerminalIcon from '@mui/icons-material/Terminal';
import LaunchIcon from '@mui/icons-material/Launch';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import SecurityIcon from '@mui/icons-material/Security';
import TypingAnimation from './TypingAnimation';
import { Link } from 'react-router-dom';

const MotionBox = motion.create(Box);
const MotionDiv = motion.create('div');

const Hero = ({ theme }) => {
  const typingTexts = [
    'Web Applications',
    'Blockchain Solutions',
    'Mobile Apps',
    'Cloud Platforms',
    'AI Integrations',
    'Enterprise Systems'
  ];

  const floatingElements = [
    { icon: <CodeIcon />, color: '#84CC16', top: '15%', left: '5%', delay: 0, size: 65 },
    { icon: <StorageIcon />, color: '#3B82F6', top: '55%', right: '8%', delay: 1, size: 55 },
    { icon: <SecurityIcon />, color: '#10B981', top: '35%', right: '20%', delay: 2, size: 50 },
    { icon: '{}', color: '#3B82F6', top: '70%', left: '15%', delay: 1.5, size: 45, isText: true },
    { icon: '</>', color: '#84CC16', top: '25%', left: '70%', delay: 0.5, size: 40, isText: true },
    { icon: 'DB', color: '#3B82F6', top: '80%', right: '25%', delay: 2.5, size: 35, isText: true },
  ];

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        marginTop: 0,
        paddingTop: 0,
        background: theme.palette.mode === 'dark' 
          ? `linear-gradient(135deg, #001E2B 0%, #001520 100%)`
          : `linear-gradient(135deg, #f0fdf4 0%, #eff6ff 100%)`,
      }}
    >
      {/* MongoDB-style Background Drawings */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        {/* Top-left green blob */}
        <MotionDiv
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            top: '-10%',
            left: '-5%',
            width: '600px',
            height: '600px',
          }}
        >
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M50 200C50 100 150 50 250 80C350 110 380 200 350 300C320 380 200 400 120 350C50 300 50 300 50 200Z"
              fill="url(#greenGradient)"
              opacity="0.15"
            />
            <defs>
              <radialGradient id="greenGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#84CC16" />
                <stop offset="100%" stopColor="#10B981" />
              </radialGradient>
            </defs>
          </svg>
        </MotionDiv>

        {/* Top-right blue blob */}
        <MotionDiv
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, -8, 0],
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-10%',
            width: '700px',
            height: '700px',
          }}
        >
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M200 20C300 10 380 80 370 180C360 280 280 350 180 360C80 370 20 280 30 180C40 80 100 30 200 20Z"
              fill="url(#blueGradient)"
              opacity="0.12"
            />
            <defs>
              <radialGradient id="blueGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </radialGradient>
            </defs>
          </svg>
        </MotionDiv>

        {/* Grid pattern */}
        <MotionDiv
          animate={{ opacity: [0.05, 0.08, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="diagonalGrid" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <line x1="0" y1="100" x2="100" y2="0" stroke="#84CC16" strokeWidth="0.5" opacity="0.3" />
                <line x1="50" y1="100" x2="100" y2="50" stroke="#3B82F6" strokeWidth="0.3" opacity="0.2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonalGrid)" />
          </svg>
        </MotionDiv>

        {/* Floating dots */}
        {[...Array(12)].map((_, i) => (
          <MotionDiv
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, i % 2 === 0 ? 20 : -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              delay: i * 0.5,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              backgroundColor: i % 2 === 0 ? '#84CC16' : '#3B82F6',
              boxShadow: `0 0 10px ${i % 2 === 0 ? '#84CC16' : '#3B82F6'}`,
              opacity: 0.4,
            }}
          />
        ))}
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} sx={{ minHeight: '90vh', alignItems: 'center' }}>
          {/* Left Column - Content */}
          <Grid item xs={12} md={7}>
            <MotionBox
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Chip
                icon={<TerminalIcon />}
                label="$ npm create @codest/app"
                sx={{
                  mb: 3,
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  color: theme.palette.primary.main,
                  border: `1px solid ${alpha('#84CC16', 0.3)}`,
                  fontFamily: 'monospace',
                  fontSize: { xs: '0.7rem', md: '0.8rem' },
                  py: 2.5,
                  px: 1,
                  backdropFilter: 'blur(10px)',
                }}
              />

              <Box sx={{ minHeight: { xs: '120px', md: '180px' } }}>
                <Typography variant="h1" sx={{ mb: 2 }}>
                  Build the future
                  <br />
                  with{' '}
                  <TypingAnimation texts={typingTexts} theme={theme} />
                </Typography>
              </Box>

              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  mb: 4,
                  maxWidth: '600px',
                  lineHeight: 1.6,
                }}
              >
                Enterprise-grade web and blockchain solutions crafted by expert developers.
                <br />
                <span style={{ 
                  background: 'linear-gradient(135deg, #84CC16, #3B82F6)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  fontFamily: 'monospace',
                  fontWeight: 600,
                }}>
                  #Innovation #Security #Performance
                </span>
              </Typography>

              {/* BUTTONS - NOW WORKING */}
              <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
                <Button
                  component={Link}
                  to="/contact"
                  variant="contained"
                  size="large"
                  endIcon={<LaunchIcon />}
                  sx={{ 
                    background: 'linear-gradient(135deg, #84CC16, #3B82F6)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    boxShadow: `0 4px 15px ${alpha('#84CC16', 0.3)}`,
                    '&:hover': { 
                      transform: 'translateY(-3px)',
                      boxShadow: `0 8px 25px ${alpha('#3B82F6', 0.4)}`,
                    },
                  }}
                >
                  Start a Project
                </Button>
                <Button
                  component={Link}
                  to="/docs"
                  variant="outlined"
                  size="large"
                  startIcon={<MenuBookIcon />}
                  sx={{
                    backdropFilter: 'blur(20px)',
                    borderColor: alpha('#84CC16', 0.3),
                    color: '#84CC16',
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    '&:hover': { 
                      transform: 'translateY(-3px)',
                      borderColor: '#84CC16',
                      backgroundColor: alpha('#84CC16', 0.1),
                    },
                  }}
                >
                  View Documentation
                </Button>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Trusted by:
                </Typography>
                <Stack direction="row" spacing={2}>
                  {['Tech Corp', 'Innovate Inc', 'Future Labs'].map((company, i) => (
                    <Typography key={i} variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      {company}
                    </Typography>
                  ))}
                </Stack>
              </Stack>
            </MotionBox>
          </Grid>

          {/* Right Column - Glass Terminal Window */}
          <Grid item xs={12} md={5}>
            <MotionBox
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              sx={{ position: 'relative', height: '450px', width: '100%' }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '400px',
                  background: alpha(theme.palette.background.paper, 0.4),
                  backdropFilter: 'blur(30px)',
                  borderRadius: '24px',
                  border: `1px solid ${alpha('#84CC16', 0.2)}`,
                  overflow: 'hidden',
                  boxShadow: `0 20px 40px ${alpha('#84CC16', 0.1)}, 0 0 60px ${alpha('#3B82F6', 0.05)}`,
                }}
              >
                <Box sx={{ 
                  display: 'flex', 
                  gap: 1, 
                  p: 2, 
                  borderBottom: `1px solid ${alpha('#84CC16', 0.1)}`,
                  background: alpha(theme.palette.background.paper, 0.3),
                }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#EF4444' }} />
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#F59E0B' }} />
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#84CC16' }} />
                  <Typography variant="caption" sx={{ ml: 2, color: 'text.secondary' }}>
                    terminal@codest:~/projects
                  </Typography>
                </Box>

                <Box sx={{ p: 3, fontFamily: 'monospace' }}>
                  <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                    <Typography variant="caption" sx={{ color: '#84CC16', display: 'block', mb: 1, fontSize: '0.85rem' }}>
                      $ codest --version
                    </Typography>
                  </motion.div>
                  <Typography variant="caption" sx={{ color: '#3B82F6', display: 'block', mb: 1, fontSize: '0.85rem' }}>
                    &gt; CODEST v3.0.0
                  </Typography>
                  <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}>
                    <Typography variant="caption" sx={{ color: '#10B981', display: 'block', mb: 1, fontSize: '0.85rem' }}>
                      $ npm run dev
                    </Typography>
                  </motion.div>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5, fontSize: '0.85rem' }}>
                    &gt; Starting development server...
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#84CC16', display: 'block', mb: 0.5, fontSize: '0.85rem' }}>
                    &gt; ✓ Compiled successfully in 2.3s
                  </Typography>
                  <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}>
                    <Typography variant="caption" sx={{ color: '#3B82F6', display: 'block', fontSize: '0.85rem' }}>
                      &gt; Ready on http://localhost:3000
                      <span style={{ display: 'inline-block', width: 8, height: 14, backgroundColor: '#3B82F6', marginLeft: 4, animation: 'blink 1s infinite' }} />
                    </Typography>
                  </motion.div>
                </Box>
              </Box>

              {/* Floating Elements */}
              {floatingElements.map((item, index) => (
                <motion.div
                  key={index}
                  animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                  transition={{ duration: 4, delay: item.delay, repeat: Infinity, repeatType: 'reverse' }}
                  style={{ position: 'absolute', top: item.top, left: item.left, right: item.right, zIndex: 2 }}
                >
                  <Box
                    sx={{
                      width: item.size,
                      height: item.size,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${alpha('#84CC16', 0.15)}, ${alpha('#3B82F6', 0.15)})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: item.color,
                      border: `1px solid ${alpha(item.color, 0.3)}`,
                      backdropFilter: 'blur(10px)',
                      fontSize: item.isText ? '1.2rem' : '1.8rem',
                      fontWeight: 'bold',
                      boxShadow: `0 8px 20px ${alpha(item.color, 0.2)}`,
                    }}
                  >
                    {item.icon}
                  </Box>
                </motion.div>
              ))}
            </MotionBox>
          </Grid>
        </Grid>
      </Container>

      <style>
        {`
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
        `}
      </style>
    </Box>
  );
};

export default Hero;