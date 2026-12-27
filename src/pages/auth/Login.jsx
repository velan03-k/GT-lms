import { useState } from 'react';
import { Alert, Box, Button, Checkbox, CircularProgress, Divider, FormControlLabel, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Eye, EyeOff, Award, BarChart3, BookOpen, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo, GlassCard } from '../../components/common/ui';
import { Blobs } from '../../components/animations/Motion';
import { DEMO } from '../../data/seed';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, session, notify } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const target = location.state?.from || '/app';

  if (session && !busy) return <Navigate to={target} replace />;

  const attempt = (e, p) => {
    setError('');
    setBusy(true);
    setTimeout(() => {
      if (login(e, p, remember)) { notify('Signed in to the demo'); navigate(target, { replace: true }); }
      else { setBusy(false); setError('That email or password does not match the demo account. Use the credentials shown below.'); }
    }, 600);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '1fr 1fr' } }}>
      <Box className="animated-gradient" sx={{ display: { xs: 'none', md: 'flex' }, position: 'relative', overflow: 'hidden', color: '#fff', p: 6, flexDirection: 'column', justifyContent: 'space-between' }}>
        <Logo light />
        <Box sx={{ position: 'relative', height: 300 }} aria-hidden>
          {[[BookOpen, 'Interactive courses', 0, '5%'], [BarChart3, 'Live progress tracking', 100, '30%'], [Award, 'Verified-style certificates', 200, '10%']].map(([Icon, text, top, left], i) => (
            <motion.div key={text} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.15 }} style={{ position: 'absolute', top, left }}>
              <Stack
                direction="row"
                spacing={2}
                className="float"
                sx={{
                  alignItems: "center",
                  animationDelay: `-${i * 2}s`,
                  p: 2.5,
                  borderRadius: 5,
                  bgcolor: 'rgba(255,255,255,.18)',
                  border: '1px solid rgba(255,255,255,.35)',
                  backdropFilter: 'blur(12px)'
                }}>
                <Icon size={32} /><Typography variant="h6">{text}</Typography>
              </Stack>
            </motion.div>
          ))}
        </Box>
        <Box><Typography variant="h4">Learn Smarter. Grow Faster. Achieve More.</Typography><Typography sx={{ opacity: 0.9, mt: 1 }}>Step inside the student experience.</Typography></Box>
      </Box>

      <Box sx={{ position: 'relative', overflow: 'hidden', display: 'grid', placeItems: 'center', p: 3 }}>
        <Blobs opacity={0.2} />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: 420, position: 'relative' }}>
          <Button startIcon={<ArrowLeft size={18} />} onClick={() => navigate('/')} sx={{ mb: 1 }}>Back to landing page</Button>
          <GlassCard sx={{ p: 3.5 }}>
            <Box sx={{ display: { md: 'none' }, mb: 2 }}><Logo /></Box>
            <Typography variant="h4" component="h1">Welcome back</Typography>
            <Typography
              sx={{
                color: "text.secondary",
                mb: 2.5
              }}>Sign in to the interactive demo.</Typography>
            <Box component="form" noValidate onSubmit={(e) => { e.preventDefault(); attempt(email, password); }}>
              <Stack spacing={2}>
                {error && <Alert severity="error">{error}</Alert>}
                <TextField label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
                <TextField label="Password" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)}
                  slotProps={{ input: { endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</IconButton></InputAdornment> } }} />
                <FormControlLabel control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} />} label="Remember me" />
                <Button type="submit" variant="contained" size="large" disabled={busy}>{busy ? <CircularProgress size={22} color="inherit" /> : 'Login'}</Button>
              </Stack>
            </Box>
            <Divider sx={{ my: 2 }}>or</Divider>
            <Button fullWidth variant="contained" color="secondary" startIcon={<Sparkles size={18} />} disabled={busy} onClick={() => attempt(DEMO.email, DEMO.password)}>Continue as Demo User</Button>
            <Box sx={{ mt: 2, p: 2, borderRadius: 3, border: '1px dashed', borderColor: 'primary.main' }}>
              <Typography variant="subtitle2">Demo credentials</Typography>
              <Typography variant="body2">Email: {DEMO.email}</Typography>
              <Typography variant="body2">Password: {DEMO.password}</Typography>
              <Button size="small" onClick={() => { setEmail(DEMO.email); setPassword(DEMO.password); }}>Fill these in</Button>
            </Box>
            <Typography variant="caption" sx={{
              color: "text.secondary"
            }}>Demo only. Do not enter a real password.</Typography>
          </GlassCard>
        </motion.div>
      </Box>
    </Box>
  );
}
