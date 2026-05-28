import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Divider,
  alpha,
  useTheme,
  Breadcrumbs,
  Link,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { motion } from 'framer-motion';
import CookieIcon from '@mui/icons-material/Cookie';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const CookiePolicy = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  const cookies = [
    { name: 'session_id', purpose: 'Session Management', duration: 'Session', type: 'Essential' },
    { name: 'csrf_token', purpose: 'Security', duration: 'Session', type: 'Essential' },
    { name: 'preferences', purpose: 'User Preferences', duration: '1 Year', type: 'Functional' },
    { name: '_ga', purpose: 'Analytics', duration: '2 Years', type: 'Analytics' },
    { name: '_gid', purpose: 'Analytics', duration: '24 Hours', type: 'Analytics' },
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
          <Typography color="text.primary">Cookie Policy</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<CookieIcon />}
            label="Cookies"
            sx={{
              backgroundColor: alpha('#F59E0B', 0.1),
              color: '#F59E0B',
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            Cookie Policy
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Last updated: January 1, 2024
          </Typography>
        </MotionBox>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: alpha(theme.palette.background.paper, 0.6),
            backdropFilter: 'blur(20px)',
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            What Are Cookies?
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 4 }}>
            Cookies are small text files stored on your device when you visit our website. They help us provide a better user experience by remembering your preferences and understanding how you use our services.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
            Cookies We Use
          </Typography>
          <TableContainer sx={{ mb: 4 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Cookie Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Purpose</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Duration</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cookies.map((cookie) => (
                  <TableRow key={cookie.name}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {cookie.name}
                      </Typography>
                    </TableCell>
                    <TableCell>{cookie.purpose}</TableCell>
                    <TableCell>{cookie.duration}</TableCell>
                    <TableCell>
                      <Chip label={cookie.type} size="small" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Managing Cookies
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
            You can control and manage cookies through your browser settings. Please note that disabling certain cookies may affect the functionality of our website. For more information, visit your browser's help documentation.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default CookiePolicy;