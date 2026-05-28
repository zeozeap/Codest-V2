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
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { motion } from 'framer-motion';
import ShieldIcon from '@mui/icons-material/Shield';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const MotionBox = motion.create(Box);

const GDPR = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  const rights = [
    { title: 'Right to Access', description: 'Request access to your personal data' },
    { title: 'Right to Rectification', description: 'Correct inaccurate personal data' },
    { title: 'Right to Erasure', description: 'Request deletion of your data' },
    { title: 'Right to Restrict', description: 'Limit processing of your data' },
    { title: 'Right to Portability', description: 'Receive your data in a portable format' },
    { title: 'Right to Object', description: 'Object to processing of your data' },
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
          <Typography color="text.primary">GDPR Compliance</Typography>
        </Breadcrumbs>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<ShieldIcon />}
            label="Compliance"
            sx={{
              backgroundColor: alpha('#10B981', 0.1),
              color: '#10B981',
              fontWeight: 600,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
            GDPR Compliance
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            We are committed to protecting your data and privacy rights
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
            mb: 4,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Our Commitment
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 4 }}>
            Codest is fully committed to complying with the General Data Protection Regulation (GDPR). We have implemented comprehensive data protection measures to ensure the security and privacy of your personal information.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
            Your GDPR Rights
          </Typography>
          <Grid container spacing={3}>
            {rights.map((right) => (
              <Grid item xs={12} sm={6} key={right.title}>
                <Card
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: alpha(theme.palette.background.paper, 0.5),
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CheckCircleIcon sx={{ color: '#10B981', fontSize: 20 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {right.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {right.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default GDPR;