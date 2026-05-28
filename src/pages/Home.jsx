import React from 'react';
import { Box } from '@mui/material';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import TeamSection from '../components/TeamSection';
import ContactSection from '../components/ContactSection';
import projectsData from '../../projects.json';
import teamData from '../../team.json';

const Home = ({ theme }) => {
  return (
    <Box>
      <Hero theme={theme} />
      <ServicesSection theme={theme} />
      <ProjectsSection projects={projectsData} theme={theme} isHomePage={true} />
      <TeamSection team={teamData} theme={theme} />
      <ContactSection theme={theme} />
    </Box>
  );
};

export default Home;