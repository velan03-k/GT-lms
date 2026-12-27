import { useState } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Tab, Tabs, TextField, Typography } from '@mui/material';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmptyState, GlassCard, IconTile, PageHeader } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import { assignments } from '../../data/learning';
import { getCourse } from '../../data/courses';
import { dueDate, formatDate } from '../../utils/scroll';

const statusOf = (s) => (!s ? ['Pending', 'warning'] : s.grade == null ? ['Submitted', 'info'] : ['Graded', 'success']);

export default function Assignments() {
  const { state, update, notify, log } = useApp();
  const [tab, setTab] = useState('All');
  const [openId, setOpen] = useState(null);
  const [file, setFile] = useState(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const item = assignments.find((a) => a.id === openId);
  const sub = item && state.submissions[item.id];
  const shown = assignments.filter((a) => tab === 'All' || statusOf(state.submissions[a.id])[0] === tab);
  const open = (id) => { setOpen(id); setFile(null); setNote(''); };

  const pick = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) { notify('Please choose a file under 10 MB', 'error'); return; }
    setFile(f.name);
    e.target.value = '';
  };
  const submit = () => {
    setBusy(true);
    const target = item;
    setTimeout(() => {
      update((s) => ({ submissions: { ...s.submissions, [target.id]: { file, note, date: new Date().toISOString() } }, activity: log(s, `Submitted ${target.title}`) }));
      setBusy(false);
      notify('Assignment submitted (demo). The file was not uploaded anywhere.');
    }, 900);
  };
  const review = () => {
    update((s) => ({ submissions: { ...s.submissions, [item.id]: { ...sub, grade: Math.round(item.marks * 0.88), feedback: 'Well structured work. Explain your trade-offs a little more next time. (Simulated feedback)' } } }));
    notify('Sample instructor feedback added', 'info');
  };

  return (
    <>
      <PageHeader title="Assignments" subtitle="Submit work and read feedback" />
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }} variant="scrollable">
        {['All', 'Pending', 'Submitted', 'Graded'].map((t) => <Tab key={t} value={t} label={t} />)}
      </Tabs>
      {!shown.length && <EmptyState title={`No ${tab.toLowerCase()} assignments`} text="Check another tab." />}
      <StaggerGrid min={300}>
        {shown.map((a) => {
          const s = state.submissions[a.id];
          const [label, color] = statusOf(s);
          return (
            <GlassCard key={a.id} hover sx={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Stack direction="row" sx={{
                justifyContent: "space-between"
              }}><IconTile icon={FileText} gradient="indigo" size={42} /><Chip size="small" color={color} label={label} /></Stack>
              <Typography variant="h6" sx={{
                fontSize: 17
              }}>{a.title}</Typography>
              <Typography variant="body2" sx={{
                color: "text.secondary"
              }}>{getCourse(a.courseId).title}</Typography>
              <Typography variant="body2">Due {dueDate(a.due)} · Marks: {s?.grade != null ? `${s.grade}/${a.marks}` : a.marks}</Typography>
              <Button variant={s ? 'outlined' : 'contained'} sx={{ mt: 'auto' }} onClick={() => open(a.id)}>{s ? 'View details' : 'View and submit'}</Button>
            </GlassCard>
          );
        })}
      </StaggerGrid>

      <Dialog open={!!item} onClose={() => !busy && setOpen(null)} fullWidth maxWidth="sm">
        {item && (
          <>
            <DialogTitle>{item.title}</DialogTitle>
            <DialogContent>
              <Typography variant="body2" sx={{
                color: "text.secondary"
              }}>{getCourse(item.courseId).title} · Due {dueDate(item.due)} · {item.marks} marks · {statusOf(sub)[0]}</Typography>
              <Typography variant="subtitle2" sx={{
                mt: 2
              }}>Instructions</Typography>
              <Typography>{item.instructions}</Typography>
              {sub ? (
                <Box sx={{
                  mt: 2
                }}>
                  <Alert icon={<CheckCircle2 />} severity="success">Submitted <b>{sub.file}</b> on {formatDate(sub.date)}.</Alert>
                  {sub.note && <Typography sx={{
                    mt: 1
                  }}>Your note: {sub.note}</Typography>}
                  <Typography variant="subtitle2" sx={{
                    mt: 2
                  }}>Instructor feedback</Typography>
                  {sub.grade != null ? <Alert severity="info">{sub.grade}/{item.marks}. {sub.feedback}</Alert> : (
                    <><Typography
                      sx={{
                        color: "text.secondary",
                        mb: 1
                      }}>Awaiting review.</Typography><Button variant="outlined" onClick={review}>Simulate instructor review</Button></>
                  )}
                </Box>
              ) : (
                <Stack spacing={2} sx={{
                  mt: 2
                }}>
                  <Stack direction="row" useFlexGap spacing={1} sx={{
                    flexWrap: "wrap"
                  }}>
                    <Button component="label" variant="outlined" startIcon={<Upload size={18} />}>Upload a file<input hidden type="file" onChange={pick} /></Button>
                    <Button onClick={() => setFile('sample-submission.pdf')}>Use a sample file</Button>
                  </Stack>
                  {file && <Chip label={file} onDelete={() => setFile(null)} sx={{ alignSelf: 'flex-start', maxWidth: '100%' }} />}
                  <TextField label="Submission note (optional)" multiline minRows={2} value={note} onChange={(e) => setNote(e.target.value)} />
                  <Typography variant="caption" sx={{
                    color: "text.secondary"
                  }}>Demo only: just the file name is saved in your browser.</Typography>
                </Stack>
              )}
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setOpen(null)} disabled={busy}>Close</Button>
              {!sub && <Button variant="contained" disabled={!file || busy} onClick={submit}>{busy ? <CircularProgress size={20} color="inherit" /> : 'Submit assignment'}</Button>}
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}
