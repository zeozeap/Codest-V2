import React from 'react';
import { Box, Container, Typography, Paper, alpha, useTheme, Breadcrumbs, Link, Chip, Grid, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import InfoIcon from '@mui/icons-material/Info';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupsIcon from '@mui/icons-material/Groups';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const MotionBox = motion.create(Box);

const About = ({ theme: propTheme }) => {
  const muiTheme = useTheme();
  const theme = propTheme || muiTheme;

  return (
    <Box component="section" sx={{ py: { xs: 10, md: 14 }, backgroundColor: theme.palette.mode === 'dark' ? '#001E2B' : '#f8fafc', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h2" sx={{ fontWeight: 800, textAlign: 'center', mb: 4 }}>About Codest</Typography>
        <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider', backgroundColor: alpha(theme.palette.background.paper, 0.6) }}>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
            Codest is a technology company based in Dhanbad, India. We specialize in web development, blockchain solutions, and cloud services.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default About;