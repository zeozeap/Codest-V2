import React, { useState, useEffect } from 'react';
import { Box, Card, CardMedia, CardContent, CardActions, Button, Typography, Chip, Stack, IconButton, alpha } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const SimpleCarousel = ({ projects, theme }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || projects.length === 0) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex, isAutoPlaying, projects.length]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleDotClick = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? -15 : 15,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
    exit: (direction) => ({
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
      rotateY: direction < 0 ? -15 : 15,
      transition: {
        duration: 0.5,
      },
    }),
  };

  if (projects.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6">No projects available</Typography>
      </Box>
    );
  }

  const currentProject = projects[currentIndex];

  return (
    <Box sx={{ position: 'relative', width: '100%', py: 4 }}>
      {/* Main Carousel Container */}
      <Box sx={{ position: 'relative', overflow: 'hidden', minHeight: 500 }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ width: '100%' }}
          >
            <Card
              sx={{
                maxWidth: 1000,
                mx: 'auto',
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)}, ${alpha(
                  theme.palette.background.default,
                  0.85
                )})`,
                backdropFilter: 'blur(20px)',
                border: `2px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                borderRadius: '32px',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
                {/* Image Section */}
                <Box sx={{ flex: 1.2, overflow: 'hidden', position: 'relative' }}>
                  <motion.img
                    src={currentProject.thumbnail}
                    alt={currentProject.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      minHeight: 350,
                    }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                  />
                  {/* Overlay gradient */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '100px',
                      background: `linear-gradient(to top, ${alpha(theme.palette.background.default, 0.9)}, transparent)`,
                    }}
                  />
                </Box>

                {/* Content Section */}
                <Box sx={{ flex: 1, p: 4 }}>
                  <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                    {currentProject.tech?.slice(0, 4).map((tech, idx) => (
                      <Chip
                        key={idx}
                        label={tech}
                        size="small"
                        sx={{
                          background: alpha(theme.palette.primary.main, 0.1),
                          color: theme.palette.primary.main,
                          fontWeight: 600,
                          backdropFilter: 'blur(10px)',
                        }}
                      />
                    ))}
                  </Stack>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      mb: 2,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    {currentProject.name}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      mb: 3,
                      lineHeight: 1.8,
                    }}
                  >
                    {currentProject.description}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Button
                      startIcon={<GitHubIcon />}
                      href={currentProject.github}
                      target="_blank"
                      variant="outlined"
                      sx={{
                        borderRadius: '100px',
                        '&:hover': { transform: 'translateX(5px)' },
                      }}
                    >
                      GitHub
                    </Button>
                    {currentProject.url && (
                      <Button
                        startIcon={<LaunchIcon />}
                        href={currentProject.url}
                        target="_blank"
                        variant="contained"
                        sx={{
                          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                          borderRadius: '100px',
                          '&:hover': { transform: 'translateX(5px)' },
                        }}
                      >
                        Live Demo
                      </Button>
                    )}
                  </Stack>
                </Box>
              </Box>
            </Card>
          </motion.div>
        </AnimatePresence>
      </Box>

      {/* Navigation Buttons */}
      <IconButton
        onClick={handlePrev}
        sx={{
          position: 'absolute',
          left: { xs: -10, md: -20 },
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: alpha(theme.palette.background.paper, 0.9),
          backdropFilter: 'blur(10px)',
          width: 50,
          height: 50,
          '&:hover': {
            backgroundColor: theme.palette.primary.main,
            color: 'white',
            transform: 'translateY(-50%) scale(1.1)',
          },
          transition: 'all 0.3s ease',
          zIndex: 10,
          boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.2)}`,
        }}
      >
        <ChevronLeftIcon />
      </IconButton>

      <IconButton
        onClick={handleNext}
        sx={{
          position: 'absolute',
          right: { xs: -10, md: -20 },
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: alpha(theme.palette.background.paper, 0.9),
          backdropFilter: 'blur(10px)',
          width: 50,
          height: 50,
          '&:hover': {
            backgroundColor: theme.palette.primary.main,
            color: 'white',
            transform: 'translateY(-50%) scale(1.1)',
          },
          transition: 'all 0.3s ease',
          zIndex: 10,
          boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.2)}`,
        }}
      >
        <ChevronRightIcon />
      </IconButton>

      {/* Dots Indicator */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mt: 4 }}>
        {projects.map((_, index) => (
          <IconButton
            key={index}
            onClick={() => handleDotClick(index)}
            size="small"
            sx={{
              color: index === currentIndex ? theme.palette.primary.main : alpha(theme.palette.text.secondary, 0.3),
              transform: index === currentIndex ? 'scale(1.3)' : 'scale(1)',
              transition: 'all 0.3s ease',
            }}
          >
            <FiberManualRecordIcon sx={{ fontSize: index === currentIndex ? 14 : 10 }} />
          </IconButton>
        ))}
      </Box>

      {/* Progress Bar */}
      {isAutoPlaying && (
        <Box
          sx={{
            position: 'absolute',
            bottom: -20,
            left: '15%',
            width: '70%',
            height: 3,
            backgroundColor: alpha(theme.palette.text.secondary, 0.1),
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 5, ease: 'linear' }}
            key={currentIndex}
            style={{
              height: '100%',
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              borderRadius: 3,
            }}
          />
        </Box>
      )}

      {/* Slide Counter */}
      <Box sx={{ textAlign: 'center', mt: 3 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {currentIndex + 1} / {projects.length}
        </Typography>
      </Box>
    </Box>
  );
};

export default SimpleCarousel;