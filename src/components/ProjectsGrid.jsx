import React from 'react';
import { Grid, Card, CardMedia, CardContent, CardActions, Button, Typography, Chip, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';

const MotionCard = motion(Card);

const ProjectsGrid = ({ projects, theme }) => {
  return (
    <Grid container spacing={4}>
      {projects.map((project, index) => (
        <Grid item xs={12} md={6} lg={4} key={project.id}>
          <MotionCard
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            <CardMedia
              component="img"
              height="220"
              image={project.thumbnail}
              alt={project.name}
              sx={{ objectFit: 'cover' }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                {project.tech?.slice(0, 3).map(tech => (
                  <Chip key={tech} label={tech} size="small" variant="outlined" />
                ))}
              </Stack>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                {project.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {project.description.substring(0, 120)}...
              </Typography>
            </CardContent>
            <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
              <Button size="small" startIcon={<GitHubIcon />} href={project.github} target="_blank">
                GitHub
              </Button>
              {project.url && (
                <Button size="small" startIcon={<LaunchIcon />} href={project.url} target="_blank">
                  Live Demo
                </Button>
              )}
            </CardActions>
          </MotionCard>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProjectsGrid;