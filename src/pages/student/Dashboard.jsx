import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock, Flame, TrendingUp, ArrowRight, Activity } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GlassCard, ProgressRing, StatRow, EmptyState } from '../../components/common/ui';
import { StaggerGrid, Blobs } from '../../components/animations/Motion';
import CourseCard from '../../components/courses/CourseCard';
import { WeeklyChart, ProgressChart } from '../../components/dashboard/Charts';
import { Badge } from './Achievements';
import { useAchievements } from '../../hooks/useAchievements';
import { courses, getCourse } from '../../data/courses';
import { assignments } from '../../data/learning';
import { dueDate, formatDate } from '../../utils/scroll';

const Title = ({ children, to }) => {
  const navigate = useNavigate();
  return (
    <Stack
      direction="row"
      sx={{
        justifyContent: "space-between",
        alignItems: "center",
        mb: 1.5
      }}>
      <Typography variant="h6" component="h2">{children}</Typography>
      {to && <Button size="small" endIcon={<ArrowRight size={14} />} onClick={() => navigate(to)}>View all</Button>}
    </Stack>
  );
};
const two = { display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(2, minmax(0,1fr))' } };

export default function Dashboard() {
  const navigate = useNavigate();
  const { state, stats } = useApp();
  const achievements = useAchievements();
  const inProgress = stats.enrolled.filter((id) => stats.progress(id) < 100).slice(0, 3);
  const recommended = courses.filter((c) => !state.enrolled[c.id]).slice(0, 3);
  const upcoming = assignments.filter((a) => !state.submissions[a.id]);

  return (
    <Stack spacing={3}>
      <Box className="animated-gradient" sx={{ position: 'relative', overflow: 'hidden', borderRadius: '24px', color: '#fff', p: { xs: 3, md: 4 } }}>
        <Blobs opacity={0.25} />
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            position: 'relative'
          }}>
          <Box>
            <Typography variant="h4" component="h1">Welcome back, {state.profile.name.split(' ')[0]}!</Typography>
            <Typography sx={{ mt: 1, mb: 2.5 }}>You are on a {stats.streak}-day streak. One lesson today keeps it going.</Typography>
            <Button variant="contained" color="inherit" onClick={() => navigate(inProgress[0] ? `/app/learn/${inProgress[0]}` : '/app/explore')} sx={{ bgcolor: '#fff', color: '#5B21B6', '&:hover': { bgcolor: '#F5F3FF' } }}>
              {inProgress[0] ? 'Resume learning' : 'Find a course'}
            </Button>
          </Box>
          <Box sx={{ bgcolor: 'rgba(255,255,255,.93)', color: '#1B1840', borderRadius: '50%', p: 1 }}><ProgressRing value={stats.overall} /></Box>
        </Stack>
      </Box>

      <StatRow items={[
        { label: 'Enrolled courses', value: stats.enrolled.length, icon: BookOpen, gradient: 'primary' },
        { label: 'Completed courses', value: stats.completed.length, icon: CheckCircle2, gradient: 'cyan' },
        { label: 'Learning hours', value: stats.hours, icon: Clock, gradient: 'indigo' },
        { label: 'Overall progress', value: stats.overall, suffix: '%', icon: TrendingUp, gradient: 'sunset' },
        { label: 'Day streak', value: stats.streak, icon: Flame, gradient: 'pink' },
      ]} />

      <Box>
        <Title to="/app/my-courses">Continue Learning</Title>
        {inProgress.length ? (
          <StaggerGrid>{inProgress.map((id) => <CourseCard key={id} course={getCourse(id)} variant="progress" />)}</StaggerGrid>
        ) : (
          <EmptyState title="All caught up" text="You have finished every enrolled course." action={<Button variant="contained" onClick={() => navigate('/app/explore')}>Explore courses</Button>} />
        )}
      </Box>

      <Box sx={two}>
        <GlassCard><Title>Weekly Learning Activity</Title><WeeklyChart /></GlassCard>
        <GlassCard><Title>Learning Progress</Title><ProgressChart /></GlassCard>
      </Box>

      <Box sx={two}>
        <GlassCard>
          <Title to="/app/assignments">Upcoming Assignments</Title>
          {upcoming.length ? upcoming.map((a) => (
            <Stack
              key={a.id}
              direction="row"
              spacing={1}
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                py: 1.2,
                borderBottom: 1,
                borderColor: "divider"
              }}>
              <Box sx={{
                minWidth: 0
              }}><Typography variant="body2" sx={{
                fontWeight: 600
              }}>{a.title}</Typography><Typography variant="caption" sx={{
                color: "text.secondary"
              }}>{getCourse(a.courseId).title}</Typography></Box>
              <Chip size="small" color="secondary" variant="outlined" label={dueDate(a.due)} />
            </Stack>
          )) : <Typography sx={{
            color: "text.secondary"
          }}>Nothing due. Nicely done.</Typography>}
        </GlassCard>
        <GlassCard>
          <Title>Recent Activities</Title>
          {state.activity.slice(0, 5).map((a) => (
            <Stack
              key={a.id}
              direction="row"
              spacing={1.5}
              sx={{
                py: 1,
                alignItems: "center"
              }}>
              <Activity size={16} color="#8B5CF6" style={{ flexShrink: 0 }} />
              <Box><Typography variant="body2">{a.text}</Typography><Typography variant="caption" sx={{
                color: "text.secondary"
              }}>{formatDate(a.at)}</Typography></Box>
            </Stack>
          ))}
        </GlassCard>
      </Box>

      <Box><Title to="/app/achievements">Achievement Badges</Title><StaggerGrid min={160} gap={2}>{achievements.map((a) => <Badge key={a.id} item={a} />)}</StaggerGrid></Box>
      <Box><Title to="/app/explore">Recommended Courses</Title><StaggerGrid>{recommended.map((c) => <CourseCard key={c.id} course={c} />)}</StaggerGrid></Box>
    </Stack>
  );
}
