import React, { useState } from 'react';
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
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  InputAdornment,
} from '@mui/material';
import { motion } from 'framer-motion';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SearchIcon from '@mui/icons-material/Search';
import CodeIcon from '@mui/icons-material/Code';
import CloudIcon from '@mui/icons-material/Cloud';
import SecurityIcon from '@mui/icons-material/Security';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const Documentation = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const docs = [
    {
      category: 'Getting Started',
      icon: <CodeIcon />,
      color: '#3B82F6',
      articles: [
        { title: 'Quick Start Guide', description: 'Set up your first project in under 5 minutes' },
        { title: 'Installation', description: 'Install Codest CLI and dependencies' },
        { title: 'Configuration', description: 'Configure your development environment' },
        { title: 'Project Structure', description: 'Understanding the project architecture' },
      ],
    },
    {
      category: 'Core Concepts',
      icon: <CloudIcon />,
      color: '#84CC16',
      articles: [
        { title: 'Architecture Overview', description: 'Learn about our system architecture' },
        { title: 'State Management', description: 'Managing application state effectively' },
        { title: 'Routing', description: 'Navigation and routing configuration' },
        { title: 'Data Fetching', description: 'API integration and data management' },
      ],
    },
    {
      category: 'Security',
      icon: <SecurityIcon />,
      color: '#F59E0B',
      articles: [
        { title: 'Authentication', description: 'Implement user authentication' },
        { title: 'Authorization', description: 'Role-based access control' },
        { title: 'Data Encryption', description: 'Encrypting sensitive data' },
        { title: 'Security Best Practices', description: 'Following security guidelines' },
      ],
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
      <Container maxWidth="lg">
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 4 }}>
          <Link component={RouterLink} to="/" color="inherit" underline="hover">
            Home
          </Link>
          <Typography color="text.primary">Documentation</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<MenuBookIcon />}
            label="Docs"
            sx={{
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            Documentation
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
            Everything you need to build with Codest
          </Typography>

          {/* Search Bar */}
          <TextField
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
            sx={{ maxWidth: 600, mx: 'auto' }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </MotionBox>

        {/* Documentation Grid */}
        <Grid container spacing={4}>
          {docs.map((doc, index) => (
            <Grid item xs={12} md={4} key={index}>
              <MotionBox
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: alpha(theme.palette.background.paper, 0.6),
                    height: '100%',
                  }}
                >
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: alpha(doc.color, 0.1),
                      color: doc.color,
                      mb: 2,
                    }}
                  >
                    {doc.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                    {doc.category}
                  </Typography>
                  {doc.articles.map((article, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          backgroundColor: alpha(theme.palette.primary.main, 0.05),
                        },
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {article.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {article.description}
                      </Typography>
                    </Box>
                  ))}
                </Paper>
              </MotionBox>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Documentation;