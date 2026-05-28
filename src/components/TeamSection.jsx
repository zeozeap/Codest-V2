import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  Stack,
  alpha,
  useTheme,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import StarIcon from '@mui/icons-material/Star';
import VerifiedIcon from '@mui/icons-material/Verified';

const MotionCard = motion.create(Card);
const MotionBox = motion.create(Box);
const MotionDiv = motion.create('div');

const TeamSection = ({ team = [], theme }) => {
  const muiTheme = useTheme();
  const currentTheme = theme || muiTheme;

  if (!team || team.length === 0) {
    return (
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
          backgroundColor: currentTheme?.palette?.mode === 'dark' ? '#001E2B' : '#f8fafc',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background effects */}
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <MotionDiv
            animate={{ scale: [1, 1.15, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
            style={{ position: 'absolute', top: '-10%', left: '-5%', width: '500px', height: '500px' }}
          >
            <svg viewBox="0 0 400 400" fill="none">
              <path d="M50 200C50 100 150 50 250 80C350 110 380 200 350 300C320 380 200 400 120 350C50 300 50 300 50 200Z" fill="url(#teamGreenGrad)" opacity="0.1" />
              <defs>
                <radialGradient id="teamGreenGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#84CC16" />
                  <stop offset="100%" stopColor="#10B981" />
                </radialGradient>
              </defs>
            </svg>
          </MotionDiv>
        </Box>

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <StarIcon sx={{ fontSize: 80, color: alpha(currentTheme?.palette?.primary?.main || '#3B82F6', 0.3), mb: 3 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.secondary', mb: 2 }}>
                Team Information Coming Soon
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                We're assembling our dream team. Stay tuned!
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: currentTheme?.palette?.mode === 'dark' ? '#001E2B' : '#f8fafc',
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, position: 'relative', zIndex: 1 }}>
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          sx={{ textAlign: 'center', mb: { xs: 8, md: 10 } }}
        >
          <Chip
            label="The Team"
            icon={<VerifiedIcon sx={{ fontSize: 16 }} />}
            sx={{
              backgroundColor: alpha(currentTheme?.palette?.primary?.main || '#3B82F6', 0.1),
              color: currentTheme?.palette?.primary?.main || '#3B82F6',
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: '2px',
              px: 2,
              py: 3,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, fontSize: { xs: '2rem', md: '3rem' } }}>
            Meet the{' '}
            <Box component="span" sx={{
              background: `linear-gradient(135deg, ${currentTheme?.palette?.primary?.main || '#3B82F6'}, ${currentTheme?.palette?.secondary?.main || '#84CC16'})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}>
              Masters
            </Box>
          </Typography>
          <Typography variant="h6" sx={{ color: 'text.secondary', maxWidth: '700px', mx: 'auto', fontWeight: 400 }}>
            The brilliant minds behind Codest's success, dedicated to creating innovative solutions.
          </Typography>
        </MotionBox>

        <Grid container spacing={4} sx={{ width: '100%', margin: 0, justifyContent: 'center' }}>
          {team.map((member, index) => (
            <Grid item xs={12} sm={6} md={4} key={member.id || index} sx={{ display: 'flex', justifyContent: 'center' }}>
              <MotionCard
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
                sx={{
                  width: '100%',
                  maxWidth: '380px',
                  borderRadius: 4,
                  border: '2px solid',
                  borderColor: 'divider',
                  backgroundColor: 'background.paper',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
              >
                <Box sx={{ height: '6px', width: '100%', background: `linear-gradient(90deg, ${currentTheme?.palette?.primary?.main || '#3B82F6'}, ${currentTheme?.palette?.secondary?.main || '#84CC16'})` }} />
                <CardContent sx={{ p: { xs: 4, md: 5 }, textAlign: 'center', position: 'relative', zIndex: 1 }}>
                  <Box sx={{ position: 'relative', display: 'inline-block', mb: 3 }}>
                    <Avatar
                      src={member.avatar}
                      alt={member.name}
                      sx={{
                        width: 140, height: 140, mx: 'auto',
                        border: `4px solid ${currentTheme?.palette?.primary?.main || '#3B82F6'}`,
                        boxShadow: `0 15px 35px ${alpha(currentTheme?.palette?.primary?.main || '#3B82F6', 0.3)}`,
                      }}
                    />
                  </Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: '1.5rem' }}>{member.name}</Typography>
                  <Box sx={{ display: 'inline-flex', mb: 2.5, px: 2, py: 0.5, borderRadius: '50px', backgroundColor: alpha(currentTheme?.palette?.primary?.main || '#3B82F6', 0.08) }}>
                    <Typography variant="subtitle1" sx={{ color: currentTheme?.palette?.primary?.main || '#3B82F6', fontFamily: 'monospace', fontWeight: 600, fontSize: '0.9rem' }}>
                      {member.role}
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7, fontSize: '0.95rem', minHeight: '60px' }}>
                    {member.bio}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mb: 3 }}>
                    {(member.languages || []).map((lang) => (
                      <Chip key={lang} label={lang} size="small" sx={{ backgroundColor: alpha(currentTheme?.palette?.primary?.main || '#3B82F6', 0.08), color: currentTheme?.palette?.primary?.main || '#3B82F6', fontWeight: 600, fontSize: '0.75rem' }} />
                    ))}
                  </Box>
                  <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                    {member.github && (
                      <Tooltip title="GitHub" arrow>
                        <IconButton href={member.github} target="_blank" size="small" sx={{ '&:hover': { backgroundColor: '#333', color: 'white' } }}>
                          <GitHubIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    {member.twitter && (
                      <Tooltip title="Twitter" arrow>
                        <IconButton href={member.twitter} target="_blank" size="small" sx={{ '&:hover': { backgroundColor: '#1DA1F2', color: 'white' } }}>
                          <TwitterIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    {member.linkedin && (
                      <Tooltip title="LinkedIn" arrow>
                        <IconButton href={member.linkedin} target="_blank" size="small" sx={{ '&:hover': { backgroundColor: '#0077B5', color: 'white' } }}>
                          <LinkedInIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    <Tooltip title="Email" arrow>
                      <IconButton href={`mailto:${member.email || 'contact@codest.in'}`} size="small" sx={{ '&:hover': { backgroundColor: currentTheme?.palette?.secondary?.main || '#84CC16', color: 'white' } }}>
                        <EmailIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </CardContent>
              </MotionCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default TeamSection;