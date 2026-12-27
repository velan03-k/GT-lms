import { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, Dialog, DialogContent, DialogTitle, Rating, Stack, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronDown, PlayCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmptyState, GlassCard, PersonAvatar } from '../../components/common/ui';
import Thumbnail from '../../components/courses/Thumbnail';
import { courses, getCourse, instructors, lessonsOf, reviews } from '../../data/courses';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, enroll } = useApp();
  const [profile, setProfile] = useState(false);
  const course = getCourse(id);
  if (!course) return <EmptyState title="Course not found" text="This course does not exist in the demo." action={<Button variant="contained" onClick={() => navigate('/app/explore')}>Browse courses</Button>} />;
  const ins = instructors[course.instructor];
  const enrolled = !!state.enrolled[id];
  const action = () => (enrolled ? navigate(`/app/learn/${id}`) : enroll(id));
  const actionLabel = enrolled ? 'Go to course' : course.price ? `Enroll for $${course.price} (demo)` : 'Enroll for free';

  return (
    <Stack spacing={3}>
      <Box><Button startIcon={<ArrowLeft size={18} />} onClick={() => navigate(-1)}>Back</Button></Box>
      <Box className="animated-gradient" sx={{ borderRadius: '24px', color: '#fff', p: { xs: 2.5, md: 4 }, display: 'grid', gap: 3, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '3fr 2fr' } }}>
        <Box>
          <Chip label={course.category} sx={{ bgcolor: 'rgba(255,255,255,.22)', color: '#fff' }} />
          <Typography variant="h3" component="h1" sx={{ my: 1.5, fontSize: { xs: 28, md: 40 } }}>{course.title}</Typography>
          <Typography>{course.description}</Typography>
          <Stack
            direction="row"
            useFlexGap
            spacing={2}
            sx={{
              flexWrap: "wrap",
              my: 2
            }}>
            <Typography>★ {course.rating}</Typography><Typography>{course.hours} hours</Typography><Typography>{course.level}</Typography><Typography>{course.students.toLocaleString()} enrolled</Typography>
          </Stack>
          <Button size="large" variant="contained" color="inherit" onClick={action} sx={{ bgcolor: '#fff', color: '#5B21B6', '&:hover': { bgcolor: '#F5F3FF' } }}>{actionLabel}</Button>
        </Box>
        <Thumbnail course={course} height={220} radius={18} />
      </Box>

      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '2fr 1fr' }, alignItems: 'start' }}>
        <Stack spacing={2.5} sx={{
          minWidth: 0
        }}>
          <GlassCard>
            <Typography variant="h6" gutterBottom>What you will learn</Typography>
            {course.modules.map((m) => <Stack key={m.title} direction="row" spacing={1} sx={{
              py: 0.5
            }}><Check size={18} color="#10B981" style={{ flexShrink: 0 }} /><Typography>Apply {m.title.toLowerCase()} to a practical exercise</Typography></Stack>)}
          </GlassCard>
          <GlassCard>
            <Typography variant="h6" gutterBottom>Curriculum · {lessonsOf(course).length} lessons</Typography>
            {course.modules.map((m, i) => (
              <Accordion key={m.title} defaultExpanded={i === 0} disableGutters elevation={0} sx={{ bgcolor: 'transparent' }}>
                <AccordionSummary expandIcon={<ChevronDown size={18} />}><Typography sx={{
                  fontWeight: 600
                }}>Module {i + 1}: {m.title}</Typography></AccordionSummary>
                <AccordionDetails>
                  {m.lessons.map((l) => <Stack
                    key={l.id}
                    direction="row"
                    spacing={1}
                    sx={{
                      py: 0.6,
                      alignItems: "center"
                    }}><PlayCircle size={16} style={{ flexShrink: 0 }} /><Typography variant="body2" sx={{
                    flex: 1
                  }}>{l.title}</Typography><Typography variant="caption">{l.minutes} min</Typography></Stack>)}
                </AccordionDetails>
              </Accordion>
            ))}
          </GlassCard>
          <GlassCard>
            <Typography variant="h6" gutterBottom>Student reviews (sample)</Typography>
            {reviews.map((r) => (
              <Box
                key={r.name}
                sx={{
                  py: 1.5,
                  borderBottom: 1,
                  borderColor: "divider"
                }}>
                <Stack direction="row" sx={{
                  justifyContent: "space-between"
                }}><Typography sx={{
                  fontWeight: 600
                }}>{r.name}</Typography><Rating value={r.stars} readOnly size="small" /></Stack>
                <Typography variant="body2" sx={{
                  color: "text.secondary"
                }}>{r.text}</Typography>
              </Box>
            ))}
          </GlassCard>
        </Stack>
        <Stack spacing={2.5}>
          <GlassCard>
            <Typography variant="h6" gutterBottom>Instructor</Typography>
            <Stack direction="row" spacing={1.5} sx={{
              alignItems: "center"
            }}><PersonAvatar name={ins.name} color={ins.color} size={56} /><Box><Typography sx={{
              fontWeight: 700
            }}>{ins.name}</Typography><Typography variant="caption">{ins.title}</Typography></Box></Stack>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                my: 1.5
              }}>{ins.bio}</Typography>
            <Button variant="outlined" size="small" onClick={() => setProfile(true)}>View profile</Button>
          </GlassCard>
          <GlassCard>
            <Typography variant="h6" gutterBottom>Skills covered</Typography>
            <Stack direction="row" useFlexGap spacing={1} sx={{
              flexWrap: "wrap"
            }}>{course.skills.map((s) => <Chip key={s} label={s} color="primary" variant="outlined" />)}</Stack>
            <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={action}>{actionLabel}</Button>
          </GlassCard>
        </Stack>
      </Box>

      <Dialog open={profile} onClose={() => setProfile(false)} fullWidth maxWidth="xs">
        <DialogTitle>{ins.name}</DialogTitle>
        <DialogContent>
          <Typography color="primary" sx={{
            fontWeight: 600
          }}>{ins.title}</Typography>
          <Typography sx={{
            my: 1
          }}>{ins.bio}</Typography>
          <Typography variant="subtitle2" sx={{
            mt: 2
          }}>Courses</Typography>
          {courses.filter((c) => c.instructor === course.instructor).map((c) => <Button key={c.id} sx={{ display: 'block', textAlign: 'left' }} onClick={() => { setProfile(false); navigate(`/app/courses/${c.id}`); }}>{c.title}</Button>)}
          <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/app/messages')}>Open messages</Button>
        </DialogContent>
      </Dialog>
    </Stack>
  );
}
