import { useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Switch, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { LogOut, Moon, RotateCcw, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GlassCard, PageHeader } from '../../components/common/ui';

const empty = { current: '', next: '', confirm: '' };

export default function Settings() {
  const navigate = useNavigate();
  const { state, update, reset, logout, notify } = useApp();
  const [pw, setPw] = useState(empty);
  const [confirmReset, setConfirmReset] = useState(false);
  const [error, setError] = useState('');

  const pref = (key, label) => (
    <FormControlLabel key={key} label={label} control={<Switch checked={state.prefs[key]} onChange={(e) => { update((s) => ({ prefs: { ...s.prefs, [key]: e.target.checked } })); notify('Preference saved'); }} />} />
  );
  const changePassword = (e) => {
    e.preventDefault();
    if (!pw.current) return setError('Enter your current password');
    if (pw.next.length < 8) return setError('New password needs at least 8 characters');
    if (pw.next !== pw.confirm) return setError('New passwords do not match');
    setError('');
    setPw(empty);
    return notify('Looks good. This is a demo, so the password was not changed.', 'info');
  };

  return (
    <>
      <PageHeader title="Settings" subtitle="Make the demo yours" />
      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '1fr 1fr' }, alignItems: 'start' }}>
        <GlassCard>
          <Typography variant="h6" sx={{
            mb: 1.5
          }}>Theme</Typography>
          <ToggleButtonGroup exclusive value={state.theme} onChange={(_, v) => v && update(() => ({ theme: v }))}>
            <ToggleButton value="light" sx={{ gap: 1, px: 3 }}><Sun size={18} />Light</ToggleButton>
            <ToggleButton value="dark" sx={{ gap: 1, px: 3 }}><Moon size={18} />Dark</ToggleButton>
          </ToggleButtonGroup>
        </GlassCard>
        <GlassCard>
          <Typography variant="h6" sx={{
            mb: 1
          }}>Notification preferences</Typography>
          <Stack>{pref('emailAlerts', 'Email alerts (simulated)')}{pref('courseReminders', 'Course reminders (simulated)')}{pref('weeklyDigest', 'Weekly digest (simulated)')}</Stack>
        </GlassCard>
        <GlassCard>
          <Typography variant="h6" sx={{
            mb: 1
          }}>Account preferences</Typography>
          <Stack>{pref('autoplay', 'Autoplay lesson videos (muted)')}</Stack>
          <Stack
            direction="row"
            useFlexGap
            spacing={1.5}
            sx={{
              flexWrap: "wrap",
              mt: 2
            }}>
            <Button variant="outlined" startIcon={<LogOut size={18} />} onClick={() => { logout(); navigate('/login', { replace: true }); }}>Logout</Button>
            <Button variant="contained" color="secondary" startIcon={<RotateCcw size={18} />} onClick={() => setConfirmReset(true)}>Reset Demo Data</Button>
          </Stack>
        </GlassCard>
        <GlassCard>
          <Typography variant="h6" sx={{
            mb: 1.5
          }}>Change password</Typography>
          <Stack component="form" noValidate onSubmit={changePassword} spacing={1.5}>
            {[['current', 'Current password'], ['next', 'New password'], ['confirm', 'Confirm new password']].map(([k, l]) => <TextField key={k} size="small" type="password" label={l} autoComplete="off" value={pw[k]} onChange={(e) => setPw({ ...pw, [k]: e.target.value })} />)}
            {error && <Typography color="error" variant="body2">{error}</Typography>}
            <Button type="submit" variant="contained">Update password</Button>
            <Typography variant="caption" sx={{
              color: "text.secondary"
            }}>Demo screen only. Nothing is stored or sent. Do not type a real password.</Typography>
          </Stack>
        </GlassCard>
      </Box>
      <Dialog open={confirmReset} onClose={() => setConfirmReset(false)}>
        <DialogTitle>Reset all demo data?</DialogTitle>
        <DialogContent>Courses, progress, submissions, messages and your profile return to their starting state.</DialogContent>
        <DialogActions><Button onClick={() => setConfirmReset(false)}>Cancel</Button><Button variant="contained" onClick={() => { reset(); setConfirmReset(false); }}>Reset</Button></DialogActions>
      </Dialog>
    </>
  );
}
