import { useEffect, useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { BarChart3, BookOpen, Award, ClipboardCheck, MessageSquare, Route, Sparkles, ChevronDown, Play, Star, ShieldCheck, Puzzle, Palette, Smartphone, Mail, Flame } from 'lucide-react';
import { Blobs, Reveal, CountUp } from '../../components/animations/Motion';
import { GlassCard, IconTile, PersonAvatar, ProgressRing } from '../../components/common/ui';
import Thumbnail from '../../components/courses/Thumbnail';
import { WeeklyChart, ProgressChart } from '../../components/dashboard/Charts';
import { courses, instructors } from '../../data/courses';
import { gradients } from '../../theme/theme';
import { scrollToSection } from '../../utils/scroll';

const features = [
  [BookOpen, 'primary', 'Interactive courses', 'Video lessons, resources, notes and discussions in one focused workspace.'],
  [BarChart3, 'cyan', 'Progress analytics', 'Learners see hours, streaks and completion at a glance.'],
  [ClipboardCheck, 'pink', 'Assessments', 'Timed quizzes with instant scoring and answer review.'],
  [Award, 'sunset', 'Certificates', 'Branded certificates generated as downloadable PDFs.'],
  [Route, 'indigo', 'Learning paths', 'Guided sequences that take people from beginner to job-ready.'],
  [MessageSquare, 'cyan', 'Messaging', 'Keep instructors and learners connected.'],
];
const steps = [['Enroll', 'Pick a course or follow a guided path.'], ['Learn', 'Watch lessons, take notes and practise.'], ['Assess', 'Submit assignments and take quizzes.'], ['Certify', 'Earn certificates and badges.']];
const reasons = [
  [Palette, 'sunset', 'Your brand', 'Colours, logo, domain and terminology tailored to you.'],
  [Puzzle, 'primary', 'Built to fit', 'Modules shaped around how your organization actually teaches.'],
  [Smartphone, 'cyan', 'Every device', 'Responsive from large desktop screens down to phones.'],
  [ShieldCheck, 'indigo', 'Room to grow', 'Designed to connect to real authentication, data and integrations.'],
];
const testimonials = [
  ['Sample Student', 'College learner persona', 'I always know what to study next. The progress view keeps me motivated.'],
  ['Sample Trainer', 'Corporate training persona', 'Courses and assessments in one place would save our team hours each week.'],
  ['Sample Manager', 'Academy lead persona', 'The learner experience is clean enough that nobody needs a manual.'],
];
const faqs = [
  ['Is this a working LMS?', 'It is an interactive demonstration. All data is sample data and actions are simulated in your browser.'],
  ['Can it be customized for our organization?', 'Yes. Branding, workflows, roles and integrations can be built around your requirements.'],
  ['Do I need an account?', 'No. Use the demo credentials or the Continue as Demo User button.'],
  ['Where is my information stored?', 'Only in your own browser storage. Nothing you type is transmitted anywhere.'],
];

function Section({ id, eyebrow, title, children, sx }) {
  return (
    <Box component="section" id={id} sx={{ py: { xs: 7, md: 11 }, position: 'relative', scrollMarginTop: 72, ...sx }}>
      <Container maxWidth="lg">
        {title && (
          <Reveal>
            <Box
              sx={{
                textAlign: "center",
                mb: 5
              }}>
              <Chip label={eyebrow} color="primary" variant="outlined" sx={{ mb: 2 }} />
              <Typography variant="h3" component="h2" sx={{ fontSize: { xs: 28, md: 40 } }}><span className="gradient-text">{title}</span></Typography>
            </Box>
          </Reveal>
        )}
        {children}
      </Container>
    </Box>
  );
}
const grid = (cols) => ({ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', md: `repeat(${cols}, minmax(0,1fr))` } });

function HeroPreview() {
  return (
    <Box sx={{ position: 'relative', px: { xs: 0, md: 2 }, py: 3 }}>
      <motion.div initial={{ opacity: 0, y: 40, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
        <GlassCard sx={{ p: 2 }} aria-label="Preview of the LearnSphere dashboard">
          <Stack direction="row" spacing={0.7} sx={{
            mb: 1.5
          }}>{['#EC4899', '#F59E0B', '#10B981'].map((c) => <Box key={c} sx={{ width: 10, height: 10, borderRadius: 5, bgcolor: c }} />)}</Stack>
          <Box sx={{ borderRadius: 3, p: 2, color: '#fff' }} className="animated-gradient"><Typography variant="h6">Welcome back, Alex!</Typography><Typography variant="body2">You are on a 7-day streak.</Typography></Box>
          <Stack
            direction="row"
            spacing={2}
            sx={{
              mt: 2,
              alignItems: "center"
            }}>
            <ProgressRing value={57} size={96} />
            <Box
              sx={{
                flex: 1,
                minWidth: 0
              }}><WeeklyChart height={130} /></Box>
          </Stack>
        </GlassCard>
      </motion.div>
      <Box className="float" sx={{ position: 'absolute', top: -10, right: { xs: 0, md: -10 }, width: 170, display: { xs: 'none', sm: 'block' } }}>
        <GlassCard sx={{ p: 1 }}><Thumbnail course={courses[0]} height={80} /><Typography variant="caption" sx={{
          fontWeight: 700
        }}>Modern React</Typography></GlassCard>
      </Box>
      <Box className="float" sx={{ position: 'absolute', bottom: -6, left: { xs: 0, md: -14 }, animationDelay: '-3s' }}>
        <GlassCard sx={{ p: 1.5 }}><Stack direction="row" spacing={1} sx={{
          alignItems: "center"
        }}><IconTile icon={Flame} gradient="pink" size={36} /><Box><Typography sx={{
          fontWeight: 700
        }}>7 days</Typography><Typography variant="caption">Learning streak</Typography></Box></Stack></GlassCard>
      </Box>
    </Box>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(0);
  useEffect(() => { if (location.state?.section) setTimeout(() => scrollToSection(location.state.section), 100); }, [location]);

  return (
    <>
      <Box id="home" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 13, md: 17 }, pb: { xs: 7, md: 10 } }}>
        <Blobs opacity={0.4} />
        {[['12%', '46%', 18], ['70%', '8%', 26], ['22%', '92%', 14]].map(([top, left, s], i) => (
          <Box key={left} aria-hidden className="float" sx={{ position: 'absolute', top, left, width: s, height: s, borderRadius: i === 1 ? '50%' : 1, background: gradients.pink, opacity: 0.6, animationDelay: `-${i * 2}s` }} />
        ))}
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Box sx={{ display: 'grid', gap: 5, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(2, minmax(0,1fr))' } }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Chip icon={<Sparkles size={14} />} label="Interactive product demo" color="primary" sx={{ mb: 2 }} />
              <Typography variant="h1" sx={{ fontSize: { xs: 42, md: 62 }, lineHeight: 1.08 }}>Transform the <span className="gradient-text">Way You Learn.</span></Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  mt: 2.5,
                  fontSize: 18,
                  maxWidth: 520
                }}>Discover a smarter learning experience with interactive courses, personalized progress tracking, assessments, and certifications.</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{
                mt: 4
              }}>
                <Button variant="contained" size="large" startIcon={<Play size={18} />} onClick={() => navigate('/login')}>Try Live Demo</Button>
                <Button variant="outlined" size="large" onClick={() => scrollToSection('features')}>Explore Platform</Button>
              </Stack>
              <Stack direction="row" spacing={{ xs: 3, sm: 5 }} sx={{
                mt: 5
              }}>
                {[[12, '', 'Sample courses'], [8, '', 'Categories'], [100, '%', 'Interactive']].map(([v, s, l]) => (
                  <Box key={l}><Typography variant="h4" className="gradient-text"><CountUp value={v} suffix={s} /></Typography><Typography variant="body2" sx={{
                    color: "text.secondary"
                  }}>{l}</Typography></Box>
                ))}
              </Stack>
            </motion.div>
            <HeroPreview />
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: 3, borderBlock: 1, borderColor: 'divider' }}>
        <Container>
          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "text.secondary",
              mb: 2
            }}>Designed for organizations like these (illustrative names, not real clients)</Typography>
          <Stack
            direction="row"
            useFlexGap
            spacing={{ xs: 2, md: 6 }}
            sx={{
              justifyContent: "center",
              flexWrap: "wrap"
            }}>
            {['Northwind Academy', 'BluePeak Institute', 'Vertex Skills', 'Orbit College', 'Lumen Corp'].map((n) => <Typography key={n} variant="h6" sx={{ opacity: 0.55 }}>{n}</Typography>)}
          </Stack>
        </Container>
      </Box>

      <Section id="features" eyebrow="Platform features" title="Everything learners need">
        <Box sx={grid(3)}>
          {features.map(([icon, g, title, text], i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <GlassCard hover sx={{ height: '100%' }}><IconTile icon={icon} gradient={g} /><Typography variant="h6" sx={{
                mt: 2
              }}>{title}</Typography><Typography sx={{
                color: "text.secondary"
              }}>{text}</Typography></GlassCard>
            </Reveal>
          ))}
        </Box>
      </Section>

      <Section id="courses" eyebrow="Popular courses" title="Explore what learners love">
        <Box sx={grid(4)}>
          {[0, 4, 3, 5].map((n, i) => {
            const c = courses[n];
            return (
              <Reveal key={c.id} delay={i * 0.08}>
                <GlassCard hover sx={{ p: 1.5, height: '100%', cursor: 'pointer' }} onClick={() => navigate('/login', { state: { from: `/app/courses/${c.id}` } })}>
                  <Thumbnail course={c} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: 16,
                      mt: 1.5
                    }}>{c.title}</Typography>
                  <Typography variant="body2" sx={{
                    color: "text.secondary"
                  }}>{instructors[c.instructor].name}</Typography>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      mt: 1
                    }}>
                    <Stack direction="row" spacing={0.5} sx={{
                      alignItems: "center"
                    }}><Star size={14} fill="#F59E0B" color="#F59E0B" /><Typography variant="body2">{c.rating}</Typography></Stack>
                    <Chip size="small" color="primary" label={c.price ? `$${c.price}` : 'Free'} />
                  </Stack>
                </GlassCard>
              </Reveal>
            );
          })}
        </Box>
      </Section>

      <Section id="how" eyebrow="How it works" title="How LearnSphere works">
        <Box sx={grid(4)}>
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <Box sx={{
                textAlign: "center"
              }}>
                <Box sx={{ width: 68, height: 68, mx: 'auto', mb: 2, borderRadius: '50%', display: 'grid', placeItems: 'center', background: Object.values(gradients)[i], color: '#fff', fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, boxShadow: '0 10px 30px rgba(124,58,237,.35)' }}>{i + 1}</Box>
                <Typography variant="h6">{t}</Typography><Typography sx={{
                color: "text.secondary"
              }}>{d}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section>

      <Section id="analytics" eyebrow="Learning analytics" title="Progress you can see">
        <Box sx={grid(2)}>
          <Reveal><GlassCard><Typography variant="h6">Weekly learning activity</Typography><WeeklyChart /></GlassCard></Reveal>
          <Reveal delay={0.1}><GlassCard><Typography variant="h6">Overall progress</Typography><ProgressChart /></GlassCard></Reveal>
        </Box>
      </Section>

      <Section id="testimonials" eyebrow="Sample testimonials" title="What learners could say">
        <Box sx={grid(3)}>
          {testimonials.map(([name, role, text], i) => (
            <Reveal key={name} delay={i * 0.08}>
              <GlassCard hover sx={{ height: '100%' }}>
                <Typography sx={{
                  mb: 2
                }}>{text}</Typography>
                <Stack direction="row" spacing={1.5} sx={{
                  alignItems: "center"
                }}><PersonAvatar name={name} /><Box><Typography sx={{
                  fontWeight: 700
                }}>{name}</Typography><Typography variant="caption" sx={{
                  color: "text.secondary"
                }}>{role}</Typography></Box></Stack>
              </GlassCard>
            </Reveal>
          ))}
        </Box>
        <Typography
          variant="caption"
          sx={{
            textAlign: "center",
            display: "block",
            color: "text.secondary",
            mt: 2
          }}>Illustrative examples written for this demo, not quotes from real customers.</Typography>
      </Section>

      <Section id="about" eyebrow="About" title="Why choose LearnSphere?">
        <Typography
          sx={{
            textAlign: "center",
            color: "text.secondary",
            maxWidth: 620,
            mx: "auto",
            mb: 4
          }}>LearnSphere is our showcase of how we design and build learning platforms. Treat it as a starting point for yours.</Typography>
        <Box sx={grid(4)}>
          {reasons.map(([icon, g, t, d], i) => (
            <Reveal key={t} delay={i * 0.08}><GlassCard hover sx={{ height: '100%' }}><IconTile icon={icon} gradient={g} /><Typography variant="h6" sx={{
              mt: 2
            }}>{t}</Typography><Typography sx={{
              color: "text.secondary"
            }}>{d}</Typography></GlassCard></Reveal>
          ))}
        </Box>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Questions, answered">
        <Box
          sx={{
            maxWidth: 760,
            mx: "auto"
          }}>
          {faqs.map(([q, a], i) => (
            <Accordion key={q} expanded={open === i} onChange={(_, x) => setOpen(x ? i : -1)} elevation={0} sx={{ mb: 1.5, border: 1, borderColor: 'divider', borderRadius: '16px !important', '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<ChevronDown size={18} />}><Typography sx={{
                fontWeight: 600
              }}>{q}</Typography></AccordionSummary>
              <AccordionDetails><Typography sx={{
                color: "text.secondary"
              }}>{a}</Typography></AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Section>

      <Section id="contact">
        <Reveal>
          <Box className="animated-gradient" sx={{ borderRadius: '32px', p: { xs: 4, md: 7 }, color: '#fff', textAlign: 'center' }}>
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: 26, md: 38 } }}>Want an LMS like this for your organization?</Typography>
            <Typography sx={{ mt: 2, mb: 4, fontSize: 18 }}>We build customized learning management systems tailored to your organization's needs.</Typography>
            <Button size="large" variant="contained" color="inherit" startIcon={<Mail size={18} />} onClick={() => navigate('/request-demo')} sx={{ bgcolor: '#fff', color: '#5B21B6', '&:hover': { bgcolor: '#F5F3FF' } }}>Request a Custom LMS</Button>
          </Box>
        </Reveal>
      </Section>
    </>
  );
}
