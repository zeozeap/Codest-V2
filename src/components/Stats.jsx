import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';

const MotionCard = motion(Card);

const stats = [
  { icon: <CodeIcon />, label: "Projects Delivered", value: "50+", color: "#60A5FA" },
  { icon: <StorageIcon />, label: "Databases Managed", value: "200+", color: "#13AA52" },
  { icon: <SpeedIcon />, label: "Uptime", value: "99.9%", color: "#F59E0B" },
  { icon: <SecurityIcon />, label: "Security Audit", value: "24/7", color: "#EF4444" },
];

const Stats = () => {
  return (
    <Grid container spacing={3} sx={{ mb: { xs: 6, md: 12 } }}>
      {stats.map((stat, idx) => (
        <Grid item xs={6} md={3} key={idx}>
          <MotionCard
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            viewport={{ once: true }}
            sx={{ p: 3, textAlign: 'center' }}
          >
            <Box sx={{ fontSize: '2.5rem', color: stat.color, mb: 1 }}>
              {stat.icon}
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
              {stat.value}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {stat.label}
            </Typography>
          </MotionCard>
        </Grid>
      ))}
    </Grid>
  );
};

export default Stats;