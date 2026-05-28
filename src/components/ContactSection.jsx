import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  IconButton,
  Tooltip,
  Chip,
  alpha,
  useTheme,
  Avatar,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LanguageIcon from '@mui/icons-material/Language';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import WorkIcon from '@mui/icons-material/Work';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';

const MotionCard = motion.create(Card);
const MotionBox = motion.create(Box);
const MotionDiv = motion.create('div');

const ContactSection = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  const contactDetails = [
    {
      icon: <EmailIcon sx={{ fontSize: 32 }} />,
      label: 'Email Address',
      value: 'contact@codest.in',
      subvalue: 'We reply within 2-4 hours',
      color: theme.palette.primary.main,
      href: 'mailto:contact@codest.in',
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 32 }} />,
      label: 'Phone Number',
      value: '+91 9110081227',
      subvalue: 'Mon-Fri, 9AM - 6PM IST',
      color: theme.palette.secondary.main,
      href: 'tel:+919110081227',
    },
    {
      icon: <LocationOnIcon sx={{ fontSize: 32 }} />,
      label: 'Location',
      value: 'Dhanbad, India',
      subvalue: 'Available for remote work worldwide',
      color: '#F59E0B',
      href: null,
    },
    {
      icon: <LanguageIcon sx={{ fontSize: 32 }} />,
      label: 'Website',
      value: 'www.codest.in',
      subvalue: 'Portfolio & Projects',
      color: '#8B5CF6',
      href: 'https://www.codest.in',
    },
    {
      icon: <WorkIcon sx={{ fontSize: 32 }} />,
      label: 'Freelancer Profile',
      value: 'Upwork / Fiverr',
      subvalue: 'Top Rated Freelancer',
      color: '#10B981',
      href: 'https://www.upwork.com',
    },
    {
      icon: <AccessTimeIcon sx={{ fontSize: 32 }} />,
      label: 'Working Hours',
      value: '9AM - 6PM PST',
      subvalue: 'Available for urgent projects',
      color: '#EC4899',
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: <GitHubIcon />,
      label: 'GitHub',
      href: 'https://github.com/codest',
      color: '#333',
      username: '@codest',
    },
    {
      icon: <TwitterIcon />,
      label: 'Twitter',
      href: 'https://twitter.com/codest',
      color: '#1DA1F2',
      username: '@codest',
    },
    {
      icon: <LinkedInIcon />,
      label: 'LinkedIn',
      href: 'https://linkedin.com/company/codest',
      color: '#0077B5',
      username: 'codest',
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor:
          theme.palette.mode === 'dark' ? 'background.default' : '#f8fafc',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        {/* Header Section */}
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-50px' }}
          sx={{
            textAlign: 'center',
            mb: { xs: 6, md: 8 },
          }}
        >
          <Chip
            label="Get In Touch"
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
            component="h2"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
              lineHeight: 1.2,
            }}
          >
            Let's{' '}
            <Box
              component="span"
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Connect
            </Box>
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: 'text.secondary',
              maxWidth: '700px',
              mx: 'auto',
              fontWeight: 400,
              lineHeight: 1.8,
              fontSize: { xs: '1rem', md: '1.15rem' },
            }}
          >
            Have a project in mind? We'd love to hear from you. Reach out
            through any of the channels below and let's create something
            amazing together.
          </Typography>
        </MotionBox>

        {/* Contact Details Grid */}
        <Grid
          container
          spacing={3}
          sx={{
            width: '100%',
            margin: 0,
            justifyContent: 'center',
            mb: 6,
          }}
        >
          {contactDetails.map((detail, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={detail.label}
              sx={{
                display: 'flex',
              }}
            >
              <MotionCard
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{
                  y: -8,
                  boxShadow: `0 20px 40px ${alpha(detail.color, 0.2)}`,
                  transition: { duration: 0.3 },
                }}
                component={detail.href ? 'a' : 'div'}
                href={detail.href}
                target={
                  detail.href?.startsWith('mailto') ||
                  detail.href?.startsWith('tel')
                    ? undefined
                    : '_blank'
                }
                rel="noopener noreferrer"
                sx={{
                  width: '100%',
                  p: { xs: 3, md: 4 },
                  borderRadius: 4,
                  border: '2px solid',
                  borderColor: 'divider',
                  textDecoration: 'none',
                  color: 'inherit',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: detail.href ? 'pointer' : 'default',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    borderColor: detail.color,
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: detail.color,
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover::before': {
                    transform: 'scaleX(1)',
                  },
                }}
              >
                {/* Icon */}
                <Box
                  sx={{
                    width: 70,
                    height: 70,
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2.5,
                    backgroundColor: alpha(detail.color, 0.1),
                    color: detail.color,
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    zIndex: 1,
                    boxShadow: `0 10px 20px ${alpha(
                      detail.color,
                      0.15
                    )}`,
                  }}
                >
                  {detail.icon}
                </Box>

                {/* Label */}
                <Typography
                  variant="caption"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontSize: '0.7rem',
                    display: 'block',
                    mb: 0.5,
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {detail.label}
                </Typography>

                {/* Value */}
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    mb: 0.5,
                    fontSize: '1.1rem',
                    position: 'relative',
                    zIndex: 1,
                    color: detail.href
                      ? detail.color
                      : 'text.primary',
                  }}
                >
                  {detail.value}
                </Typography>

                {/* Subvalue */}
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.8rem',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {detail.subvalue}
                </Typography>

                {/* Hover gradient */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(circle at 50% 0%, ${alpha(
                      detail.color,
                      0.08
                    )}, transparent 60%)`,
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    pointerEvents: 'none',
                  }}
                />
              </MotionCard>
            </Grid>
          ))}
        </Grid>

        {/* Social Links & Quick Response Section */}
        <Grid container spacing={4} alignItems="stretch">
          {/* Quick Response Card */}
          <Grid item xs={12} md={6}>
            <MotionCard
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              sx={{
                p: 4,
                height: '100%',
                borderRadius: 4,
                background: `linear-gradient(135deg, ${alpha(
                  theme.palette.success.main,
                  0.1
                )}, ${alpha(theme.palette.success.main, 0.05)})`,
                border: '1px solid',
                borderColor: alpha(theme.palette.success.main, 0.2),
                display: 'flex',
                alignItems: 'center',
                gap: 3,
              }}
            >
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: alpha(
                    theme.palette.success.main,
                    0.15
                  ),
                  color: theme.palette.success.main,
                  flexShrink: 0,
                }}
              >
                <StarIcon sx={{ fontSize: 40 }} />
              </Box>
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: theme.palette.success.main,
                    mb: 1,
                  }}
                >
                  Quick Response Guaranteed
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.6,
                  }}
                >
                  We typically respond within 2-4 hours during
                  business days. Urgent projects get priority
                  support.
                </Typography>
              </Box>
            </MotionCard>
          </Grid>

        </Grid>

        {/* Bottom Message */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true, margin: '-50px' }}
          sx={{
            textAlign: 'center',
            mt: { xs: 6, md: 8 },
          }}
        >
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontStyle: 'italic',
              fontSize: '1.1rem',
              fontWeight: 400,
            }}
          >
            Prefer a direct approach? Drop us an email and we'll get back to
            you faster than you can say "code"!
          </Typography>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default ContactSection;