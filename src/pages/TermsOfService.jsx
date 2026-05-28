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
} from '@mui/material';
import { motion } from 'framer-motion';
import GavelIcon from '@mui/icons-material/Gavel';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const TermsOfService = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: 'By accessing and using Codest\'s services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services.'
    },
    {
      title: '2. Services Description',
      content: 'Codest provides web development, blockchain solutions, cloud services, and related software development services. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time.'
    },
    {
      title: '3. User Obligations',
      content: 'Users agree to provide accurate information, maintain the confidentiality of their account credentials, use our services in compliance with all applicable laws, and not engage in any activity that may harm our systems.'
    },
    {
      title: '4. Intellectual Property',
      content: 'All content, code, designs, and materials created by Codest remain our intellectual property unless otherwise agreed in writing. Upon full payment, clients receive a license to use the deliverables.'
    },
    {
      title: '5. Payment Terms',
      content: 'Payment terms are specified in individual project agreements. Late payments may result in service suspension. All fees are non-refundable unless otherwise stated in the project agreement.'
    },
    {
      title: '6. Limitation of Liability',
      content: 'Codest shall not be liable for any indirect, incidental, special, or consequential damages. Our total liability is limited to the amount paid for the specific service in question.'
    },
    {
      title: '7. Termination',
      content: 'Either party may terminate services with 30 days written notice. Codest reserves the right to terminate services immediately for breach of these terms.'
    },
    {
      title: '8. Governing Law',
      content: 'These terms are governed by the laws of India. Any disputes shall be resolved through binding arbitration in Dhanbad, Jharkhand, India.'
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
          <Typography color="text.primary">Terms of Service</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<GavelIcon />}
            label="Legal"
            sx={{
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            Terms of Service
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
          {sections.map((section, index) => (
            <MotionBox
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, mt: index === 0 ? 0 : 4 }}>
                {section.title}
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2 }}>
                {section.content}
              </Typography>
              {index < sections.length - 1 && <Divider sx={{ my: 3 }} />}
            </MotionBox>
          ))}

          <Divider sx={{ my: 4 }} />

          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              If you have any questions, contact us at{' '}
              <Link href="mailto:contact@codest.in" underline="hover">
                contact@codest.in
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default TermsOfService;