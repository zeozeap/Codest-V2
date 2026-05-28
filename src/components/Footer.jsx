import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Stack,
  Divider,
  alpha,
  Tooltip,
  Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import VerifiedIcon from '@mui/icons-material/Verified';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import { Link } from 'react-router-dom';

const MotionBox = motion.create(Box);
const MotionIconButton = motion.create(IconButton);

const Footer = ({ theme }) => {
  const footerLinks = {
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Projects', path: '/projects' },
      { name: 'Services', path: '/services' },
      { name: 'Team', path: '/team' },
    ],
    Resources: [
      { name: 'Documentation', path: '/docs' },
      { name: 'API Reference', path: '/api' },
      { name: 'Support Center', path: '/support' },
      { name: 'System Status', path: '/status' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
      { name: 'GDPR', path: '/gdpr' },
    ],
  };

  const quickStats = [
    { icon: <VerifiedIcon />, label: 'ISO Certified', color: '#3B82F6' },
    { icon: <SecurityIcon />, label: 'GDPR Compliant', color: '#10B981' },
    { icon: <SpeedIcon />, label: '99.9% Uptime', color: '#F59E0B' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        mt: 'auto',
        backgroundColor: theme.palette.mode === 'dark' 
          ? alpha(theme.palette.background.paper, 0.3)
          : alpha(theme.palette.background.paper, 0.5),
        backdropFilter: 'blur(30px) saturate(180%)',
        borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        overflow: 'hidden',
      }}
    >
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', opacity: 0.03 }}>
        <Box sx={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: `radial-gradient(circle, ${theme.palette.primary.main}, transparent 70%)` }} />
        <Box sx={{ position: 'absolute', bottom: -100, left: -100, width: 300, height: 300, borderRadius: '50%', background: `radial-gradient(circle, ${theme.palette.secondary.main}, transparent 70%)` }} />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ py: 6 }}>
          <Grid container spacing={6}>
            {/* Brand Column */}
            <Grid item xs={12} md={4}>
              <MotionBox initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
                <Stack spacing={2.5}>
                  {/* Logo - FIXED */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: 3,
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: theme.palette.mode === 'dark' ? '#ffffff' : 'transparent',
                        padding: '8px',
                        boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.3)}`,
                      }}
                    >
                      <img 
                        src="/logo.png" 
                        alt="Codest" 
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'contain',
                          display: 'block',
                        }} 
                      />
                    </Box>
                    <Box>
                      <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '1px' }}>
                        CODEST
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                        Enterprise Solutions
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '0.9rem' }}>
                    Building the future with precision. We craft enterprise-grade web and blockchain solutions that drive innovation and transform businesses worldwide.
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {quickStats.map((stat) => (
                      <Chip key={stat.label} icon={stat.icon} label={stat.label} size="small" sx={{ backgroundColor: alpha(stat.color, 0.1), color: stat.color, border: `1px solid ${alpha(stat.color, 0.2)}`, fontSize: '0.7rem', fontWeight: 500 }} />
                    ))}
                  </Box>

                  <Stack direction="row" spacing={0.5}>
                    {[
                      { icon: <GitHubIcon />, label: 'GitHub', color: '#333', href: 'https://github.com/codest' },
                      { icon: <TwitterIcon />, label: 'Twitter', color: '#1DA1F2', href: 'https://twitter.com/codest' },
                      { icon: <LinkedInIcon />, label: 'LinkedIn', color: '#0077B5', href: 'https://linkedin.com/company/codest' },
                    ].map((social) => (
                      <Tooltip key={social.label} title={social.label} arrow>
                        <IconButton href={social.href} target="_blank" sx={{ color: 'text.secondary', '&:hover': { color: social.color, backgroundColor: alpha(social.color, 0.1), transform: 'translateY(-3px)' } }}>
                          {social.icon}
                        </IconButton>
                      </Tooltip>
                    ))}
                  </Stack>
                </Stack>
              </MotionBox>
            </Grid>

            {/* Links Columns */}
            {Object.entries(footerLinks).map(([category, links], catIndex) => (
              <Grid item xs={6} sm={4} md={2} key={category}>
                <MotionBox initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: catIndex * 0.1 }} viewport={{ once: true }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2.5, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.75rem', color: 'text.primary', position: 'relative', '&::after': { content: '""', position: 'absolute', bottom: -8, left: 0, width: 30, height: 3, borderRadius: '4px', background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` } }}>
                    {category}
                  </Typography>
                  <Stack spacing={1.5}>
                    {links.map((link) => (
                      <Typography key={link.name} component={Link} to={link.path} variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', cursor: 'pointer', transition: 'all 0.2s ease', fontSize: '0.85rem', '&:hover': { color: theme.palette.primary.main, transform: 'translateX(5px)' } }}>
                        {link.name}
                      </Typography>
                    ))}
                  </Stack>
                </MotionBox>
              </Grid>
            ))}

            {/* Contact Column */}
            <Grid item xs={12} md={4}>
              <MotionBox initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} viewport={{ once: true }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2.5, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.75rem', position: 'relative', '&::after': { content: '""', position: 'absolute', bottom: -8, left: 0, width: 30, height: 3, borderRadius: '4px', background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` } }}>
                  Get In Touch
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3, fontSize: '0.85rem' }}>
                  Have a project in mind? We'd love to hear from you.
                </Typography>

                <Stack spacing={2}>
                  {[
                    { icon: <EmailIcon fontSize="small" />, text: 'contact@codest.in', subtext: 'We reply within 2-4 hours', href: 'mailto:contact@codest.in', color: theme.palette.primary.main },
                    { icon: <PhoneIcon fontSize="small" />, text: '+91 9110081227', subtext: 'Mon-Fri, 9AM - 6PM IST', href: 'tel:+919110081227', color: theme.palette.secondary.main },
                    { icon: <LocationOnIcon fontSize="small" />, text: 'Dhanbad, India', subtext: 'Available worldwide', href: null, color: '#F59E0B' },
                  ].map((info, index) => (
                    <Box key={index} component={info.href ? 'a' : 'div'} href={info.href} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 3, textDecoration: 'none', color: 'inherit', border: '1px solid', borderColor: alpha(info.color, 0.1), backgroundColor: alpha(info.color, 0.02), '&:hover': { borderColor: info.color, backgroundColor: alpha(info.color, 0.05), transform: 'translateX(5px)' } }}>
                      <Box sx={{ width: 40, height: 40, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: alpha(info.color, 0.1), color: info.color, flexShrink: 0 }}>{info.icon}</Box>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>{info.text}</Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>{info.subtext}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </MotionBox>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ borderColor: alpha(theme.palette.divider, 0.1) }} />
        
        <Box sx={{ py: 3, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: { xs: 'center', sm: 'left' }, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap', justifyContent: 'center' }}>
            © {new Date().getFullYear()} CODEST. All rights reserved.
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
              Built with <FavoriteIcon sx={{ fontSize: 14, color: '#EF4444' }} /> Love and Code.
            </Box>
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>Secured by SSL • 256-bit Encryption</Typography>
            <Tooltip title="Back to top" arrow>
              <MotionIconButton onClick={scrollToTop} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main }}>
                <ArrowUpwardIcon />
              </MotionIconButton>
            </Tooltip>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;