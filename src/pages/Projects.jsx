import React from 'react';
import { Box } from '@mui/material';
import ProjectsSection from '../components/ProjectsSection';
import projectsData from '../../projects.json';

const Projects = ({ theme }) => {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <ProjectsSection projects={projectsData} theme={theme} isHomePage={false} />
    </Box>
  );
};

export default Projects;