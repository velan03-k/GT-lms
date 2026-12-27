import { useCallback, useEffect, useState } from 'react';
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, LinearProgress, Radio, RadioGroup, Stack, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmptyState, GlassCard, ProgressRing } from '../../components/common/ui';
import { quizzes } from '../../data/learning';

export default function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { update, log } = useApp();
  const quiz = quizzes.find((q) => q.id === id);
  const [answers, setAnswers] = useState({});
  const [index, setIndex] = useState(0);
  const [deadline, setDeadline] = useState(() => Date.now() + (quiz?.minutes ?? 0) * 60000);
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState(null);
  const left = Math.max(0, Math.ceil((deadline - now) / 1000));

  const submit = useCallback(() => {
    const correct = quiz.questions.filter((q, i) => answers[i] === q.answer).length;
    const pct = Math.round((correct / quiz.questions.length) * 100);
    setConfirm(false);
    setResult({ correct, pct });
    window.scrollTo(0, 0);
    update((s) => ({
      quizResults: { ...s.quizResults, [quiz.id]: { last: pct, best: Math.max(pct, s.quizResults[quiz.id]?.best ?? 0) } },
      activity: log(s, `Scored ${pct}% on ${quiz.title}`),
    }));
  }, [answers, quiz, update, log]);

  useEffect(() => {
    if (!quiz || result) return undefined;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [quiz, result]);
  useEffect(() => { if (quiz && !result && left === 0) submit(); }, [quiz, result, left, submit]);

  if (!quiz) return <EmptyState title="Quiz not found" text="This quiz does not exist in the demo." action={<Button variant="contained" onClick={() => navigate('/app/assessments')}>All quizzes</Button>} />;

  const retry = () => { setAnswers({}); setIndex(0); setResult(null); setDeadline(Date.now() + quiz.minutes * 60000); setNow(Date.now()); };
  const total = quiz.questions.length;
  const answered = Object.keys(answers).length;

  if (result) {
    return (
      <Stack
        spacing={2.5}
        sx={{
          maxWidth: 820,
          mx: "auto"
        }}>
        <GlassCard sx={{ textAlign: 'center' }}>
          <Typography variant="h4" component="h1" gutterBottom>{result.pct >= 80 ? 'Outstanding!' : result.pct >= 50 ? 'Good effort!' : 'Keep practising'}</Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              my: 2
            }}><ProgressRing value={result.pct} size={150} /></Box>
          <Typography variant="h6">You scored {result.correct} out of {total}</Typography>
          <Typography
            sx={{
              color: "text.secondary",
              mb: 2
            }}>{result.correct} correct · {total - result.correct} incorrect or unanswered</Typography>
          <Stack direction="row" spacing={1.5} sx={{
            justifyContent: "center"
          }}>
            <Button variant="contained" onClick={retry}>Retry quiz</Button>
            <Button variant="outlined" onClick={() => navigate('/app/assessments')}>Back to quizzes</Button>
          </Stack>
        </GlassCard>
        {quiz.questions.map((q, i) => {
          const ok = answers[i] === q.answer;
          return (
            <GlassCard key={q.text} sx={{ borderLeft: `5px solid ${ok ? '#10B981' : '#EF4444'}` }}>
              <Stack direction="row" spacing={1}>{ok ? <CheckCircle2 color="#10B981" style={{ flexShrink: 0 }} /> : <XCircle color="#EF4444" style={{ flexShrink: 0 }} />}<Typography sx={{
                fontWeight: 700
              }}>{i + 1}. {q.text}</Typography></Stack>
              <Typography variant="body2" sx={{
                mt: 1
              }}>Your answer: {answers[i] == null ? 'Not answered' : q.options[answers[i]]}</Typography>
              {!ok && <Typography variant="body2" sx={{
                color: "success.main"
              }}>Correct answer: {q.options[q.answer]}</Typography>}
            </GlassCard>
          );
        })}
      </Stack>
    );
  }

  const q = quiz.questions[index];
  return (
    <Stack
      spacing={2}
      sx={{
        maxWidth: 820,
        mx: "auto"
      }}>
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center"
        }}>
        <Box><Typography variant="h5" component="h1">{quiz.title}</Typography><Typography variant="body2" sx={{
          color: "text.secondary"
        }}>{answered} of {total} answered</Typography></Box>
        <Chip icon={<Clock size={16} />} color={left < 60 ? 'error' : 'primary'} label={`${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`} aria-label="Time remaining" />
      </Stack>
      <LinearProgress variant="determinate" value={(answered / total) * 100} aria-label="Quiz progress" />
      <GlassCard sx={{ p: { xs: 2.5, md: 4 } }}>
        <motion.div key={index} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
          <Typography variant="caption">Question {index + 1} of {total}</Typography>
          <Typography variant="h6" sx={{
            mb: 2
          }}>{q.text}</Typography>
          <RadioGroup name={`q${index}`} value={answers[index] ?? ''} onChange={(e) => setAnswers({ ...answers, [index]: Number(e.target.value) })}>
            {q.options.map((o, i) => (
              <FormControlLabel key={o} value={i} control={<Radio />} label={o} sx={{ m: 0, mb: 1, px: 1, py: 0.5, border: 1, borderRadius: 3, borderColor: answers[index] === i ? 'primary.main' : 'divider', bgcolor: answers[index] === i ? 'action.selected' : 'transparent' }} />
            ))}
          </RadioGroup>
        </motion.div>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            mt: 2
          }}>
          <Button disabled={!index} onClick={() => setIndex(index - 1)}>Previous</Button>
          {index < total - 1 ? <Button variant="contained" onClick={() => setIndex(index + 1)}>Next</Button> : <Button variant="contained" color="secondary" onClick={() => setConfirm(true)}>Submit quiz</Button>}
        </Stack>
      </GlassCard>
      <Stack
        direction="row"
        useFlexGap
        spacing={1}
        sx={{
          flexWrap: "wrap",
          justifyContent: "center"
        }}>
        {quiz.questions.map((x, i) => <Button key={x.text} aria-label={`Go to question ${i + 1}`} variant={i === index ? 'contained' : answers[i] != null ? 'outlined' : 'text'} onClick={() => setIndex(i)} sx={{ minWidth: 40, px: 0 }}>{i + 1}</Button>)}
      </Stack>
      <Stack direction="row" sx={{
        justifyContent: "space-between"
      }}>
        <Button color="inherit" onClick={() => navigate('/app/assessments')}>Leave quiz</Button>
        <Button onClick={() => setConfirm(true)}>Finish and submit</Button>
      </Stack>
      <Dialog open={confirm} onClose={() => setConfirm(false)}>
        <DialogTitle>Submit your answers?</DialogTitle>
        <DialogContent>{answered < total ? `${total - answered} question(s) are still unanswered.` : 'You have answered every question.'}</DialogContent>
        <DialogActions><Button onClick={() => setConfirm(false)}>Keep working</Button><Button variant="contained" onClick={submit}>Submit</Button></DialogActions>
      </Dialog>
    </Stack>
  );
}
