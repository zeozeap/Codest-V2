import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  alpha,
  useTheme,
  Breadcrumbs,
  Link,
  Chip,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { motion } from 'framer-motion';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const Status = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  const services = [
    { name: 'Web Application', status: 'Operational', uptime: '99.99%' },
    { name: 'API Services', status: 'Operational', uptime: '99.95%' },
    { name: 'Database', status: 'Operational', uptime: '99.99%' },
    { name: 'CDN', status: 'Operational', uptime: '100%' },
    { name: 'Authentication', status: 'Operational', uptime: '99.98%' },
    { name: 'Storage', status: 'Operational', uptime: '99.97%' },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: theme.palette.mode === 'dark' ? '#001E2B' : '#f8fafc',
        minHeight: '100vh',
      }}
    >
      <Container maxWidth="md">
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 4 }}>
          <Link component={RouterLink} to="/" color="inherit" underline="hover">
            Home
          </Link>
          <Typography color="text.primary">System Status</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<MonitorHeartIcon />}
            label="Status"
            sx={{
              backgroundColor: alpha('#10B981', 0.1),
              color: '#10B981',
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            System Status
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#10B981' }} />
            <Typography variant="h6" sx={{ color: '#10B981' }}>
              All Systems Operational
            </Typography>
          </Box>
        </MotionBox>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: alpha(theme.palette.background.paper, 0.6),
          }}
        >
          {services.map((service, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 2,
                borderRadius: 2,
                mb: 1,
                backgroundColor: alpha(theme.palette.background.paper, 0.5),
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <CheckCircleIcon sx={{ color: '#10B981' }} />
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {service.name}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {service.uptime}
                </Typography>
                <Chip
                  label={service.status}
                  size="small"
                  sx={{
                    backgroundColor: alpha('#10B981', 0.1),
                    color: '#10B981',
                    fontWeight: 600,
                  }}
                />
              </Box>
            </Box>
          ))}
        </Paper>
      </Container>
    </Box>
  );
};

export default Status;