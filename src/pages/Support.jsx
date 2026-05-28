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
  Button,
  TextField,
} from '@mui/material';
import { motion } from 'framer-motion';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import EmailIcon from '@mui/icons-material/Email';
import ChatIcon from '@mui/icons-material/Chat';
import PhoneIcon from '@mui/icons-material/Phone';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const Support = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  const supportOptions = [
    {
      icon: <EmailIcon sx={{ fontSize: 40 }} />,
      title: 'Email Support',
      description: 'Get help via email within 2-4 hours',
      color: theme.palette.primary.main,
    },
    {
      icon: <ChatIcon sx={{ fontSize: 40 }} />,
      title: 'Live Chat',
      description: 'Chat with our team in real-time',
      color: '#10B981',
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 40 }} />,
      title: 'Phone Support',
      description: 'Premium phone support available',
      color: '#F59E0B',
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
          <Typography color="text.primary">Support Center</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<SupportAgentIcon />}
            label="Help"
            sx={{
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            Support Center
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            We're here to help you succeed
          </Typography>
        </MotionBox>

        <Grid container spacing={4} sx={{ mb: 6 }}>
          {supportOptions.map((option, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <MotionBox
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: alpha(theme.palette.background.paper, 0.6),
                  }}
                >
                  <Box sx={{ color: option.color, mb: 2 }}>{option.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {option.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {option.description}
                  </Typography>
                </Card>
              </MotionBox>
            </Grid>
          ))}
        </Grid>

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
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
            Submit a Ticket
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Name" variant="outlined" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Email" type="email" variant="outlined" />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Subject" variant="outlined" />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Message" multiline rows={4} variant="outlined" />
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  borderRadius: 3,
                  py: 1.5,
                }}
              >
                Submit Ticket
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default Support;