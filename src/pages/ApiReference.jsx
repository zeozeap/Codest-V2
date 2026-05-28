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
import ApiIcon from '@mui/icons-material/Api';
import HttpIcon from '@mui/icons-material/Http';
import DataObjectIcon from '@mui/icons-material/DataObject';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const ApiReference = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  const endpoints = [
    {
      method: 'GET',
      path: '/api/v1/projects',
      description: 'Retrieve all projects',
      color: '#10B981',
    },
    {
      method: 'POST',
      path: '/api/v1/projects',
      description: 'Create a new project',
      color: '#3B82F6',
    },
    {
      method: 'GET',
      path: '/api/v1/projects/:id',
      description: 'Get project by ID',
      color: '#10B981',
    },
    {
      method: 'PUT',
      path: '/api/v1/projects/:id',
      description: 'Update project details',
      color: '#F59E0B',
    },
    {
      method: 'DELETE',
      path: '/api/v1/projects/:id',
      description: 'Delete a project',
      color: '#EF4444',
    },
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
          <Typography color="text.primary">API Reference</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<ApiIcon />}
            label="API"
            sx={{
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            API Reference
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Complete API documentation for developers
          </Typography>
        </MotionBox>

        {/* Endpoints */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: alpha(theme.palette.background.paper, 0.6),
            mb: 4,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
            Endpoints
          </Typography>
          {endpoints.map((endpoint, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                p: 2,
                borderRadius: 2,
                mb: 1,
                backgroundColor: alpha(theme.palette.background.paper, 0.5),
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                },
              }}
            >
              <Chip
                label={endpoint.method}
                size="small"
                sx={{
                  backgroundColor: alpha(endpoint.color, 0.1),
                  color: endpoint.color,
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  minWidth: 70,
                }}
              />
              <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                {endpoint.path}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', ml: 'auto' }}>
                {endpoint.description}
              </Typography>
            </Box>
          ))}
        </Paper>

        {/* Authentication */}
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
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Authentication
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
            All API requests require authentication via Bearer token. Include your API key in the Authorization header:
          </Typography>
          <Box
            sx={{
              p: 2,
              mt: 2,
              borderRadius: 2,
              backgroundColor: alpha('#1E293B', 0.5),
              fontFamily: 'monospace',
              fontSize: '0.9rem',
            }}
          >
            Authorization: Bearer your_api_key_here
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default ApiReference;