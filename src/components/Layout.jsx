import React from 'react';
import { Box, alpha } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children, theme }) => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar theme={theme} />
      <motion.div style={{ opacity, flex: 1 }}>
        <Box sx={{ pt: '80px' }}>
          {children}
        </Box>
      </motion.div>
      <Footer theme={theme} />
    </Box>
  );
};

export default Layout;