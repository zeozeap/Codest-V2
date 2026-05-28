import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const TypingAnimation = ({ texts, theme }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = texts[currentIndex];
      
      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentIndex((currentIndex + 1) % texts.length);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isDeleting, texts]);

  // Find the longest text to set fixed width
  const longestText = texts.reduce((a, b) => a.length > b.length ? a : b, '');
  
  return (
    <Box sx={{ display: 'inline-block', position: 'relative', minWidth: { xs: '200px', md: '300px' } }}>
      <Typography
        variant="h1"
        component="span"
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, #F59E0B)`,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          display: 'inline-block',
          whiteSpace: 'nowrap',
        }}
      >
        {currentText}
        <span style={{ display: 'inline-block', width: '2px', height: '1.2em', backgroundColor: theme.palette.primary.main, marginLeft: '4px', verticalAlign: 'middle' }} />
      </Typography>
    </Box>
  );
};

export default TypingAnimation;