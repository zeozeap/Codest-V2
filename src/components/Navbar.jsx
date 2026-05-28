import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Container,
  Box,
  useMediaQuery,
  alpha,
  Divider,
} from '@mui/material';
import { motion } from 'framer-motion';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HomeIcon from '@mui/icons-material/Home';
import WorkIcon from '@mui/icons-material/Work';
import BuildIcon from '@mui/icons-material/Build';
import GroupsIcon from '@mui/icons-material/Groups';
import MailIcon from '@mui/icons-material/Mail';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import NightlightIcon from '@mui/icons-material/Nightlight';
import LightModeIcon from '@mui/icons-material/LightMode';
import { Link, useLocation } from 'react-router-dom';

const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);

const Navbar = ({ theme, toggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useMediaQuery('(max-width:900px)');
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: <HomeIcon /> },
    { name: 'Projects', path: '/projects', icon: <WorkIcon /> },
    { name: 'Services', path: '/services', icon: <BuildIcon /> },
    { name: 'Team', path: '/team', icon: <GroupsIcon /> },
    { name: 'Contact', path: '/contact', icon: <MailIcon /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 300, p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <MotionBox initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {/* Logo in Drawer */}
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <img src="/logo.png" alt="Codest" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>CODEST</Typography>
          </Box>
        </MotionBox>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 3 }} />

      <List sx={{ flex: 1 }}>
        {navItems.map((item, index) => (
          <MotionBox key={item.name} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: index * 0.1 }}>
            <ListItem
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
              sx={{
                mb: 1,
                borderRadius: 3,
                backgroundColor: location.pathname === item.path ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.08), transform: 'translateX(5px)' },
              }}
            >
              <ListItemIcon sx={{ color: location.pathname === item.path ? theme.palette.primary.main : 'text.secondary', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.name} primaryTypographyProps={{ sx: { color: location.pathname === item.path ? theme.palette.primary.main : 'text.primary', fontWeight: location.pathname === item.path ? 600 : 400 } }} />
              {location.pathname === item.path && <ArrowForwardIcon sx={{ color: theme.palette.primary.main, fontSize: 18 }} />}
            </ListItem>
          </MotionBox>
        ))}
      </List>

      <Box sx={{ mt: 'auto' }}>
        <Divider sx={{ mb: 3 }} />
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <IconButton size="small" href="https://github.com/codest" target="_blank"><GitHubIcon fontSize="small" /></IconButton>
          <IconButton size="small" href="https://twitter.com/codest" target="_blank"><TwitterIcon fontSize="small" /></IconButton>
          <IconButton size="small" href="https://linkedin.com/company/codest" target="_blank"><LinkedInIcon fontSize="small" /></IconButton>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 2 : 0}
        sx={{
          backgroundColor: scrolled ? alpha(theme.palette.background.default, 0.8) : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? `1px solid ${alpha(theme.palette.divider, 0.1)}` : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
            {/* Logo */}
            <MotionBox initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', cursor: 'pointer' }}>
                {/* Logo Image */}
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2.5,
                    overflow: 'hidden',
                    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                  }}
                >
                  <img src="/logo.png" alt="Codest" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '1px', lineHeight: 1.2 }}>
                    CODEST
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                    Solutions
                  </Typography>
                </Box>
              </Box>
            </MotionBox>

            {/* Desktop Navigation */}
            {!isMobile ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {navItems.map((item, index) => (
                  <MotionBox key={item.name} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                    <Button
                      component={Link}
                      to={item.path}
                      startIcon={item.icon}
                      sx={{
                        color: location.pathname === item.path ? theme.palette.primary.main : 'text.primary',
                        fontWeight: location.pathname === item.path ? 600 : 400,
                        px: 2, py: 1, borderRadius: 3, textTransform: 'none', fontSize: '0.9rem',
                        backgroundColor: location.pathname === item.path ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                        '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.05) },
                      }}
                    >
                      {item.name}
                    </Button>
                  </MotionBox>
                ))}
                
                <MotionBox initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.5 }}>
                  <IconButton onClick={toggleTheme} sx={{ ml: 1, backgroundColor: alpha(theme.palette.text.primary, 0.05) }}>
                    {theme.palette.mode === 'dark' ? <LightModeIcon /> : <NightlightIcon />}
                  </IconButton>
                </MotionBox>

                <MotionBox initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.6 }}>
                  <MotionButton
                    component={Link}
                    to="/contact"
                    variant="contained"
                    endIcon={<RocketLaunchIcon />}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    sx={{
                      ml: 2,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      borderRadius: 3, px: 3, py: 1, textTransform: 'none', fontWeight: 600,
                      boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.3)}`,
                    }}
                  >
                    Get Started
                  </MotionButton>
                </MotionBox>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton onClick={toggleTheme} size="small"><LightModeIcon fontSize="small" /></IconButton>
                <IconButton onClick={handleDrawerToggle}><MenuIcon /></IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={mobileOpen} onClose={handleDrawerToggle} sx={{ '& .MuiDrawer-paper': { backgroundColor: theme.palette.background.default } }}>
        {drawer}
      </Drawer>

      <Toolbar />
    </>
  );
};

export default Navbar;