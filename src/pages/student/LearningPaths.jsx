import { Box, Button, LinearProgress, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Route } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GlassCard, PageHeader } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import { paths } from '../../data/learning';
import { getCourse } from '../../data/courses';
import { gradients } from '../../theme/theme';

export default function LearningPaths() {
  const navigate = useNavigate();
  const { stats, state, enroll } = useApp();
  return (
    <>
      <PageHeader title="Learning Paths" subtitle="Guided sequences toward a role" />
      <StaggerGrid min={300}>
        {paths.map((p) => {
          const pct = Math.round(p.courses.reduce((s, id) => s + stats.progress(id), 0) / p.courses.length);
          const next = p.courses.find((id) => stats.progress(id) < 100);
          return (
            <GlassCard key={p.id} hover sx={{ p: 0, overflow: 'hidden', height: '100%' }}>
              <Box sx={{ background: gradients[p.gradient], color: '#fff', p: 2.5 }}><Route /><Typography variant="h5">{p.title}</Typography><Typography variant="body2">{p.blurb}</Typography></Box>
              <Box sx={{
                p: 2.5
              }}>
                <Stack direction="row" sx={{
                  justifyContent: "space-between"
                }}><Typography variant="body2">Path progress</Typography><Typography variant="body2" sx={{
                  fontWeight: 700
                }}>{pct}%</Typography></Stack>
                <LinearProgress variant="determinate" value={pct} aria-label={`${p.title} progress`} />
                <Stack spacing={1} sx={{
                  my: 2
                }}>
                  {p.courses.map((id, i) => (
                    <Button key={id} color="inherit" onClick={() => navigate(`/app/courses/${id}`)} sx={{ justifyContent: 'flex-start', textAlign: 'left', borderRadius: 3, gap: 1.5 }}>
                      {stats.progress(id) === 100 ? <CheckCircle2 size={22} color="#10B981" style={{ flexShrink: 0 }} /> : <Box sx={{ width: 22, height: 22, flexShrink: 0, borderRadius: 11, border: 2, borderColor: 'primary.main', fontSize: 11, display: 'grid', placeItems: 'center' }}>{i + 1}</Box>}
                      <Typography variant="body2" sx={{
                        flex: 1
                      }}>{getCourse(id).title}</Typography>
                      <Typography variant="caption">{stats.progress(id)}%</Typography>
                    </Button>
                  ))}
                </Stack>
                <Button fullWidth variant="contained" disabled={!next} onClick={() => { if (!state.enrolled[next]) enroll(next); navigate(`/app/learn/${next}`); }}>{next ? (pct ? 'Continue path' : 'Start path') : 'Path complete'}</Button>
              </Box>
            </GlassCard>
          );
        })}
      </StaggerGrid>
    </>
  );
}
