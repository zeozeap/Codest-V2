import React from 'react';
import {
  Box,
  Typography,
  Button,
  alpha,
  Container,
  Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import StarIcon from '@mui/icons-material/Star';
import { Link } from 'react-router-dom';
import SimpleCarousel from './SimpleCarousel';

const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);

const ProjectsSection = ({ projects = [], theme, isHomePage = false }) => {
  // FIX: Handle both array and object imports
  const projectArray = Array.isArray(projects) ? projects : (projects?.default || projects?.projects || []);
  const displayProjects = isHomePage ? projectArray.slice(0, 6) : projectArray;

  if (!projectArray || projectArray.length === 0) {
    return (
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          backgroundColor: theme?.palette?.mode === 'dark' ? '#001E2B' : '#f8fafc',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <StarIcon
                sx={{
                  fontSize: 80,
                  color: alpha(theme?.palette?.primary?.main || '#3B82F6', 0.3),
                  mb: 3,
                }}
              />
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.secondary', mb: 2 }}>
                Projects Coming Soon
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 500, mx: 'auto' }}>
                We're working on exciting projects. Check back soon to see our portfolio!
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: theme?.palette?.mode === 'dark' ? '#001E2B' : '#f8fafc',
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}
        >
          <Chip
            label="Our Work"
            icon={<RocketLaunchIcon sx={{ fontSize: 16 }} />}
            sx={{
              backgroundColor: alpha(theme?.palette?.secondary?.main || '#84CC16', 0.1),
              color: theme?.palette?.secondary?.main || '#84CC16',
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: '2px',
              px: 2,
              py: 3,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            Featured{' '}
            <Box component="span" sx={{
              background: `linear-gradient(135deg, ${theme?.palette?.primary?.main || '#3B82F6'}, ${theme?.palette?.secondary?.main || '#84CC16'})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}>
              Projects
            </Box>
          </Typography>
        </MotionBox>

        <Box sx={{ width: '100%', maxWidth: '1100px', mx: 'auto' }}>
          <SimpleCarousel projects={displayProjects} theme={theme} />
        </Box>

        {isHomePage && projectArray.length > 6 && (
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <MotionButton
              component={Link}
              to="/projects"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{
                background: `linear-gradient(135deg, ${theme?.palette?.primary?.main || '#3B82F6'}, ${theme?.palette?.secondary?.main || '#84CC16'})`,
                px: 6,
                py: 1.8,
                borderRadius: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                textTransform: 'none',
              }}
            >
              View All Projects
            </MotionButton>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default ProjectsSection;