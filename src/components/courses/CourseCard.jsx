import { Box, Button, Chip, LinearProgress, Stack, Typography } from '@mui/material';
import { Clock, Star, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../common/ui';
import Thumbnail from './Thumbnail';
import { instructors, lessonsOf } from '../../data/courses';
import { useApp } from '../../context/AppContext';

const Meta = ({ icon: Icon, children }) => (
  <Stack direction="row" spacing={0.5} sx={{
    alignItems: "center"
  }}><Icon size={14} /><Typography variant="caption">{children}</Typography></Stack>
);

// variant "progress" is used for enrolled courses, "catalog" for discovery.
export default function CourseCard({ course, variant = 'catalog', list }) {
  const navigate = useNavigate();
  const { state, stats, enroll } = useApp();
  const enrolled = state.enrolled[course.id];
  const pct = stats.progress(course.id);
  const catalog = variant === 'catalog';
  const open = () => navigate(catalog ? `/app/courses/${course.id}` : `/app/learn/${course.id}`);
  return (
    <GlassCard hover sx={{ p: 1.5, height: '100%', display: 'flex', flexDirection: list ? { xs: 'column', sm: 'row' } : 'column', gap: 1.5 }}>
      <Box onClick={open} sx={{ cursor: 'pointer', position: 'relative', width: list ? { xs: '100%', sm: 240 } : '100%', flexShrink: 0 }}>
        <Thumbnail course={course} />
        <Chip size="small" label={catalog ? (course.price ? `$${course.price}` : 'Free') : course.category} sx={{ position: 'absolute', top: 10, left: 10, bgcolor: '#fff', color: course.price || !catalog ? '#5B21B6' : '#047857' }} />
      </Box>
      <Stack spacing={1} sx={{ flex: 1, p: 0.5, minWidth: 0 }}>
        <Typography variant="h6" component="h3" onClick={open} sx={{ fontSize: 16, cursor: 'pointer' }}>{course.title}</Typography>
        <Typography variant="body2" sx={{
          color: "text.secondary"
        }}>{instructors[course.instructor].name}{catalog && ` · ${course.category}`}</Typography>
        <Stack
          direction="row"
          spacing={1.5}
          useFlexGap
          sx={{
            flexWrap: "wrap",
            color: "text.secondary"
          }}>
          <Meta icon={Clock}>{course.hours}h</Meta>
          {catalog && <><Meta icon={Star}>{course.rating}</Meta><Meta icon={Users}>{course.students.toLocaleString()} enrolled</Meta></>}
        </Stack>
        {catalog ? (
          <Box><Chip size="small" variant="outlined" color="primary" label={course.level} /></Box>
        ) : (
          <Box>
            <Stack direction="row" sx={{
              justifyContent: "space-between"
            }}>
              <Typography variant="caption">{enrolled.done.length}/{lessonsOf(course).length} lessons</Typography>
              <Typography variant="caption" sx={{
                fontWeight: 700
              }}>{pct}%</Typography>
            </Stack>
            <LinearProgress variant="determinate" value={pct} aria-label={`${course.title} progress`} />
          </Box>
        )}
        <Stack direction="row" spacing={1} sx={{ mt: 'auto !important', pt: 1 }}>
          {catalog ? (
            <>
              <Button size="small" variant="outlined" onClick={open}>Details</Button>
              <Button size="small" variant="contained" onClick={() => (enrolled ? navigate(`/app/learn/${course.id}`) : enroll(course.id))}>{enrolled ? 'Go to course' : 'Enroll'}</Button>
            </>
          ) : (
            <Button size="small" variant="contained" onClick={open}>{pct === 100 ? 'Review course' : 'Continue Learning'}</Button>
          )}
        </Stack>
      </Stack>
    </GlassCard>
  );
}
