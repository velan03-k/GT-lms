import { Button, Chip, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GlassCard, IconTile, PageHeader } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import { quizzes } from '../../data/learning';
import { getCourse } from '../../data/courses';

export default function Assessments() {
  const navigate = useNavigate();
  const { state } = useApp();
  return (
    <>
      <PageHeader title="Assessments" subtitle="Timed quizzes with instant results" />
      <StaggerGrid>
        {quizzes.map((q, i) => {
          const r = state.quizResults[q.id];
          return (
            <GlassCard key={q.id} hover sx={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Stack direction="row" sx={{
                justifyContent: "space-between"
              }}><IconTile icon={ClipboardCheck} gradient={['primary', 'pink', 'cyan', 'sunset'][i]} /><Chip size="small" variant="outlined" color="primary" label={q.level} /></Stack>
              <Typography variant="h6">{q.title}</Typography>
              <Typography variant="body2" sx={{
                color: "text.secondary"
              }}>{getCourse(q.courseId).title}</Typography>
              <Typography variant="body2">{q.questions.length} questions · {q.minutes} minutes</Typography>
              {r && <Typography variant="body2" color="primary" sx={{
                fontWeight: 700
              }}>Best {r.best}% · last {r.last}%</Typography>}
              <Button variant="contained" sx={{ mt: 'auto' }} onClick={() => navigate(`/app/assessments/${q.id}`)}>{r ? 'Retake quiz' : 'Start quiz'}</Button>
            </GlassCard>
          );
        })}
      </StaggerGrid>
    </>
  );
}
