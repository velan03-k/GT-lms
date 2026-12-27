import { useState } from 'react';
import { Box, Button, LinearProgress, List, ListItemButton, ListItemIcon, ListItemText, Stack, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2, Circle, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmptyState, GlassCard, PersonAvatar } from '../../components/common/ui';
import { getCourse, lessonsOf } from '../../data/courses';
import { downloadText } from '../../services/download';
import video from '../../assets/sample-lesson.mp4';

export default function Workspace() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, update, enroll, completeLesson, stats, notify } = useApp();
  const course = getCourse(id);
  const enrolment = state.enrolled[id];
  const [current, setCurrent] = useState(() => {
    if (!course) return 0;
    const i = lessonsOf(course).findIndex((l) => !enrolment?.done.includes(l.id));
    return Math.max(i, 0);
  });
  const [tab, setTab] = useState(0);
  const [comment, setComment] = useState('');

  if (!course) return <EmptyState title="Course not found" text="This course does not exist in the demo." action={<Button variant="contained" onClick={() => navigate('/app/my-courses')}>My courses</Button>} />;
  if (!enrolment) return <EmptyState title="You are not enrolled yet" text={course.title} action={<Button variant="contained" onClick={() => enroll(id)}>Enroll now</Button>} />;

  const lessons = lessonsOf(course);
  const lesson = lessons[current];
  const done = enrolment.done.includes(lesson.id);
  const note = state.notes[lesson.id] ?? '';
  const thread = state.discussions[lesson.id] ?? [{ who: 'Sample learner', text: 'The practice task really helped this click for me.' }];
  const resources = [
    ['Lesson summary.txt', `LearnSphere demo resource\n\n${lesson.title}\n\nKey points:\n1. Review the concept.\n2. Try the exercise.\n3. Note your questions.\n`],
    ['Practice checklist.txt', `Practice checklist for ${course.title}\n[ ] Watch the lesson\n[ ] Complete the exercise\n[ ] Mark the lesson complete\n`],
  ];

  const post = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    update((s) => ({ discussions: { ...s.discussions, [lesson.id]: [...thread, { who: s.profile.name, text: comment.trim() }] } }));
    setComment('');
    notify('Comment posted (demo)');
  };

  return (
    <Stack spacing={2}>
      <Box>
        <Button startIcon={<ArrowLeft size={18} />} onClick={() => navigate('/app/my-courses')}>My courses</Button>
        <Typography variant="h5" component="h1">{course.title}</Typography>
        <Stack direction="row" spacing={2} sx={{
          alignItems: "center"
        }}>
          <LinearProgress variant="determinate" value={stats.progress(id)} sx={{ flex: 1 }} aria-label="Course progress" />
          <Typography data-testid="course-progress" sx={{
            fontWeight: 700
          }}>{stats.progress(id)}%</Typography>
        </Stack>
      </Box>
      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) 300px' }, alignItems: 'start' }}>
        <Stack spacing={2} sx={{
          minWidth: 0
        }}>
          <GlassCard sx={{ p: 1.5 }}>
            <Box component="video" key={lesson.id} src={video} controls playsInline autoPlay={state.prefs.autoplay} muted={state.prefs.autoplay} sx={{ width: '100%', aspectRatio: '16/9', borderRadius: 3, display: 'block', bgcolor: '#000' }} />
            <Box
              sx={{
                px: 1,
                pt: 1.5
              }}>
              <Typography variant="h6">{lesson.title}</Typography>
              <Typography variant="body2" sx={{
                color: "text.secondary"
              }}>Lesson {current + 1} of {lessons.length} · {lesson.minutes} min · sample video</Typography>
              <Stack
                direction="row"
                useFlexGap
                spacing={1}
                sx={{
                  flexWrap: "wrap",
                  mt: 1.5
                }}>
                <Button variant="outlined" startIcon={<ChevronLeft size={18} />} disabled={!current} onClick={() => setCurrent(current - 1)}>Previous</Button>
                <Button variant="outlined" endIcon={<ChevronRight size={18} />} disabled={current === lessons.length - 1} onClick={() => setCurrent(current + 1)}>Next</Button>
                <Button variant="contained" color={done ? 'primary' : 'secondary'} disabled={done} startIcon={<CheckCircle2 size={18} />} onClick={() => completeLesson(id, lesson.id)}>{done ? 'Completed' : 'Mark as Complete'}</Button>
                {stats.progress(id) === 100 && <Button variant="contained" onClick={() => navigate('/app/certificates')}>View certificate</Button>}
              </Stack>
            </Box>
          </GlassCard>
          <GlassCard>
            <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" sx={{ mb: 2 }}>
              <Tab label="Resources" /><Tab label="My notes" /><Tab label="Discussion" />
            </Tabs>
            {tab === 0 && resources.map(([name, text]) => (
              <Button key={name} variant="outlined" startIcon={<Download size={16} />} sx={{ mr: 1, mb: 1 }} onClick={() => { downloadText(name, text); notify(`Downloading ${name}`, 'info'); }}>{name}</Button>
            ))}
            {tab === 1 && (
              <>
                <TextField fullWidth multiline minRows={4} label="Personal notes for this lesson" value={note} onChange={(e) => update((s) => ({ notes: { ...s.notes, [lesson.id]: e.target.value } }))} />
                <Typography variant="caption" sx={{
                  color: "text.secondary"
                }}>Saved automatically in this browser.</Typography>
              </>
            )}
            {tab === 2 && (
              <Stack spacing={1.5}>
                {thread.map((c, i) => <Stack key={i} direction="row" spacing={1.5}><PersonAvatar name={c.who} size={34} /><Box sx={{
                  minWidth: 0
                }}><Typography variant="subtitle2">{c.who}</Typography><Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>{c.text}</Typography></Box></Stack>)}
                <Box component="form" onSubmit={post} sx={{ display: 'flex', gap: 1 }}>
                  <TextField size="small" fullWidth placeholder="Ask a question or share a tip" value={comment} onChange={(e) => setComment(e.target.value)} />
                  <Button type="submit" variant="contained" disabled={!comment.trim()}>Post</Button>
                </Box>
              </Stack>
            )}
          </GlassCard>
        </Stack>
        <GlassCard sx={{ p: 1, maxHeight: { md: '80vh' }, overflowY: 'auto' }}>
          {course.modules.map((m, mi) => (
            <List key={m.title} dense subheader={<Typography
              variant="subtitle2"
              sx={{
                px: 2,
                py: 1
              }}>Module {mi + 1}: {m.title}</Typography>}>
              {m.lessons.map((l) => {
                const i = lessons.indexOf(lessons.find((x) => x.id === l.id));
                return (
                  <ListItemButton key={l.id} selected={i === current} onClick={() => setCurrent(i)} sx={{ borderRadius: 2 }}>
                    <ListItemIcon sx={{ minWidth: 32 }}>{enrolment.done.includes(l.id) ? <CheckCircle2 size={18} color="#10B981" /> : <Circle size={18} />}</ListItemIcon>
                    <ListItemText primary={l.title.split(': ')[1]} secondary={`${l.minutes} min`} />
                  </ListItemButton>
                );
              })}
            </List>
          ))}
        </GlassCard>
      </Box>
    </Stack>
  );
}
