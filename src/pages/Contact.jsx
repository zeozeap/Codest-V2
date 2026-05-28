import React from 'react';
import { Container } from '@mui/material';
import ContactSection from '../components/ContactSection';

const Contact = ({ theme }) => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <ContactSection theme={theme} />
    </Container>
  );
};

export default Contact;
