import React from 'react';
import {
  Container,
  Typography,
  Box,
  alpha,
  Chip,
  Card,
  IconButton,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import WebIcon from '@mui/icons-material/Web';
import StorageIcon from '@mui/icons-material/Storage';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const MotionBox = motion.create(Box);

const services = [
  {
    icon: <WebIcon sx={{ fontSize: 48 }} />,
    title: 'Web Development',
    description:
      'Modern responsive web applications using React, Next.js, and cutting-edge technologies. We build scalable solutions that drive business growth.',
    features: [
      'React/Next.js',
      'TypeScript',
      'Responsive Design',
      'PWA Development',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js'],
    color: '#60A5FA',
    rating: 4.9,
    popular: true,
  },
  {
    icon: <StorageIcon sx={{ fontSize: 48 }} />,
    title: 'Database Solutions',
    description:
      'Scalable database architecture with MongoDB, PostgreSQL, and real-time synchronization for enterprise applications.',
    features: [
      'MongoDB/PostgreSQL',
      'Data Migration',
      'Performance Tuning',
      'Backup Solutions',
    ],
    tech: ['MongoDB', 'PostgreSQL', 'Redis', 'Firebase'],
    color: '#13AA52',
    rating: 4.8,
    popular: false,
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 48 }} />,
    title: 'Blockchain Development',
    description:
      'Smart contracts, DeFi applications, and Web3 integration for decentralized solutions that transform industries.',
    features: [
      'Smart Contracts',
      'DeFi Protocols',
      'NFT Marketplaces',
      'Web3 Integration',
    ],
    tech: ['Solidity', 'Ethereum', 'Web3.js', 'Hardhat'],
    color: '#F59E0B',
    rating: 5.0,
    popular: true,
  },
  {
    icon: <SpeedIcon sx={{ fontSize: 48 }} />,
    title: 'Performance Optimization',
    description:
      'Speed optimization, caching strategies, and CDN integration for lightning-fast applications with exceptional UX.',
    features: [
      'Load Time Optimization',
      'CDN Setup',
      'Caching Strategies',
      'Core Web Vitals',
    ],
    tech: ['Lighthouse', 'Webpack', 'CDN', 'Redis'],
    color: '#EF4444',
    rating: 4.7,
    popular: false,
  },
  {
    icon: <DesignServicesIcon sx={{ fontSize: 48 }} />,
    title: 'UI/UX Design',
    description:
      'Beautiful, intuitive interfaces with focus on user experience and accessibility that delight your users.',
    features: [
      'Wireframing',
      'Prototyping',
      'User Testing',
      'Accessibility',
    ],
    tech: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
    color: '#8B5CF6',
    rating: 4.9,
    popular: false,
  },
  {
    icon: <CloudQueueIcon sx={{ fontSize: 48 }} />,
    title: 'Cloud Services',
    description:
      'AWS, Azure, and Google Cloud deployment with DevOps best practices for reliable and scalable infrastructure.',
    features: [
      'Cloud Migration',
      'CI/CD Setup',
      'Kubernetes',
      'Monitoring',
    ],
    tech: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
    color: '#EC4899',
    rating: 4.8,
    popular: false,
  },
];

const Services = ({ theme }) => {
  // Service Carousel Component
  const ServiceCarousel = () => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [direction, setDirection] = React.useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = React.useState(true);

    React.useEffect(() => {
      if (!isAutoPlaying || services.length === 0) return;
      const timer = setInterval(() => {
        setDirection(1);
        setCurrentIndex((prev) =>
          prev === services.length - 1 ? 0 : prev + 1
        );
      }, 5000);
      return () => clearInterval(timer);
    }, [currentIndex, isAutoPlaying]);

    const handlePrev = () => {
      setDirection(-1);
      setCurrentIndex((prev) =>
        prev === 0 ? services.length - 1 : prev - 1
      );
      setIsAutoPlaying(false);
      setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const handleNext = () => {
      setDirection(1);
      setCurrentIndex((prev) =>
        prev === services.length - 1 ? 0 : prev + 1
      );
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
      }),
      center: {
        x: 0,
        opacity: 1,
        scale: 1,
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
        transition: { duration: 0.5 },
      }),
    };

    const currentService = services[currentIndex];

    return (
      <Box sx={{ position: 'relative', width: '100%', py: 2 }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', minHeight: 450 }}>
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
                  maxWidth: 900,
                  mx: 'auto',
                  background: `linear-gradient(135deg, ${alpha(
                    theme.palette.background.paper,
                    0.95
                  )}, ${alpha(theme.palette.background.default, 0.85)})`,
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${alpha(currentService.color, 0.3)}`,
                  borderRadius: '32px',
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    p: { xs: 3, md: 5 },
                    gap: { xs: 3, md: 4 },
                    alignItems: 'center',
                  }}
                >
                  {/* Left - Icon */}
                  <Box
                    sx={{
                      flex: '0 0 auto',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    {currentService.popular && (
                      <Chip
                        label="Popular"
                        size="small"
                        sx={{
                          backgroundColor: alpha(currentService.color, 0.15),
                          color: currentService.color,
                          fontWeight: 700,
                          border: `1px solid ${alpha(currentService.color, 0.3)}`,
                        }}
                      />
                    )}
                    <Box
                      sx={{
                        width: 110,
                        height: 110,
                        borderRadius: 5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: alpha(currentService.color, 0.1),
                        color: currentService.color,
                        boxShadow: `0 15px 35px ${alpha(currentService.color, 0.25)}`,
                      }}
                    >
                      {currentService.icon}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <StarIcon sx={{ fontSize: 20, color: '#F59E0B' }} />
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {currentService.rating}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        /5
                      </Typography>
                    </Box>
                  </Box>

                  {/* Right - Content */}
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 800,
                        mb: 1.5,
                        fontSize: { xs: '1.5rem', md: '2rem' },
                        background: `linear-gradient(135deg, ${currentService.color}, ${alpha(currentService.color, 0.7)})`,
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                      }}
                    >
                      {currentService.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.7, fontSize: '0.95rem' }}
                    >
                      {currentService.description}
                    </Typography>

                    {/* Tech Chips */}
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 2 }}>
                      {currentService.tech.map((tech, idx) => (
                        <Chip
                          key={idx}
                          label={tech}
                          size="small"
                          sx={{
                            backgroundColor: alpha(currentService.color, 0.08),
                            color: currentService.color,
                            fontWeight: 600,
                            border: `1px solid ${alpha(currentService.color, 0.2)}`,
                          }}
                        />
                      ))}
                    </Box>

                    {/* Features */}
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                        gap: 1,
                      }}
                    >
                      {currentService.features.map((feature, idx) => (
                        <Box
                          key={idx}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            p: 1,
                            borderRadius: 2,
                            '&:hover': {
                              backgroundColor: alpha(currentService.color, 0.05),
                            },
                          }}
                        >
                          <CheckCircleIcon sx={{ fontSize: 18, color: currentService.color }} />
                          <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>{feature}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Card>
            </motion.div>
          </AnimatePresence>
        </Box>

        {/* Navigation Arrows */}
        <IconButton
          onClick={handlePrev}
          sx={{
            position: 'absolute',
            left: { xs: 0, md: -20 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: alpha(theme.palette.background.paper, 0.9),
            backdropFilter: 'blur(10px)',
            width: 48,
            height: 48,
            '&:hover': {
              backgroundColor: theme.palette.primary.main,
              color: 'white',
              transform: 'translateY(-50%) scale(1.1)',
            },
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
            right: { xs: 0, md: -20 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: alpha(theme.palette.background.paper, 0.9),
            backdropFilter: 'blur(10px)',
            width: 48,
            height: 48,
            '&:hover': {
              backgroundColor: theme.palette.primary.main,
              color: 'white',
              transform: 'translateY(-50%) scale(1.1)',
            },
            zIndex: 10,
            boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.2)}`,
          }}
        >
          <ChevronRightIcon />
        </IconButton>

        {/* Dots */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mt: 3 }}>
          {services.map((_, index) => (
            <IconButton
              key={index}
              onClick={() => handleDotClick(index)}
              size="small"
              sx={{
                color:
                  index === currentIndex
                    ? theme.palette.primary.main
                    : alpha(theme.palette.text.secondary, 0.3),
                transform: index === currentIndex ? 'scale(1.3)' : 'scale(1)',
                transition: 'all 0.3s ease',
              }}
            >
              <FiberManualRecordIcon
                sx={{ fontSize: index === currentIndex ? 14 : 10 }}
              />
            </IconButton>
          ))}
        </Box>

        {/* Progress Bar */}
        {isAutoPlaying && (
          <Box
            sx={{
              position: 'absolute',
              bottom: -15,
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

        {/* Counter */}
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {currentIndex + 1} / {services.length}
          </Typography>
        </Box>
      </Box>
    );
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor:
          theme.palette.mode === 'dark' ? 'background.default' : '#f8fafc',
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Background Decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          opacity: 0.04,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            right: '-5%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${theme.palette.primary.main}, transparent 70%)`,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '10%',
            left: '-5%',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${theme.palette.secondary.main}, transparent 70%)`,
          }}
        />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}
        >
          <Chip
            label="Our Services"
            icon={<RocketLaunchIcon sx={{ fontSize: 16 }} />}
            sx={{
              backgroundColor: alpha(theme.palette.secondary.main, 0.1),
              color: theme.palette.secondary.main,
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: '2px',
              px: 2,
              py: 3,
              mb: 3,
              '& .MuiChip-icon': {
                color: theme.palette.secondary.main,
              },
            }}
          />
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
            }}
          >
            Our{' '}
            <Box
              component="span"
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Services
            </Box>
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'text.secondary',
              maxWidth: '700px',
              mx: 'auto',
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.15rem' },
            }}
          >
            Browse through our professional services. We deliver excellence at every step.
          </Typography>
        </MotionBox>

        {/* Carousel */}
        <ServiceCarousel />
      </Container>
    </Box>
  );
};

export default Services;