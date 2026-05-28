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
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { motion } from 'framer-motion';
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const PrivacyPolicy = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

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
          <Typography color="text.primary">Privacy Policy</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<PrivacyTipIcon />}
            label="Privacy"
            sx={{
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            Privacy Policy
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
            1. Information We Collect
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
            We collect information that you provide directly to us, including:
          </Typography>
          <List>
            {['Name and contact information', 'Email address', 'Company name', 'Project requirements and specifications', 'Communication preferences'].map((item) => (
              <ListItem key={item} sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30 }}>
                  <CheckCircleOutlineOutlinedIcon sx={{ color: theme.palette.primary.main, fontSize: 18 }} />
                </ListItemIcon>
                <ListItemText primary={item} primaryTypographyProps={{ variant: 'body2' }} />
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            2. How We Use Information
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
            We use the collected information to provide and improve our services, communicate with you about projects and updates, send technical notices and support messages, and comply with legal obligations.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            3. Data Protection
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
            We implement industry-standard security measures including 256-bit encryption, strict access controls, and regular security audits to protect your data. Your information is stored on secure, encrypted servers and is never sold to third parties.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            4. Your Rights
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
            You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time. To exercise these rights, contact us at contact@codest.in.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              For privacy-related inquiries, contact us at{' '}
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

export default PrivacyPolicy;