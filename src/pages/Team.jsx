import React from 'react';
import { Box } from '@mui/material';
import TeamSection from '../components/TeamSection';
import teamData from '../../team.json';

const Team = ({ theme }) => {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <TeamSection team={teamData} theme={theme} />
    </Box>
  );
};

export default Team;