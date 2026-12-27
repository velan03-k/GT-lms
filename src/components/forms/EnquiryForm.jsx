import { useState } from 'react';
import { Alert, Box, Button, Checkbox, Chip, CircularProgress, FormControlLabel, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { motion } from 'motion/react';
import { CheckCircle2, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const orgTypes = ['School', 'College / University', 'Corporate', 'Training institute', 'Non-profit', 'Other'];
const features = ['Course management', 'Assessments', 'Certificates', 'Analytics', 'Live classes', 'Mobile app', 'Payments', 'Integrations'];
const blank = { name: '', company: '', email: '', phone: '', type: '', features: [], notes: '' };

export default function EnquiryForm({ onDone }) {
  const { update, notify } = useApp();
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const toggle = (f) => setForm({ ...form, features: form.features.includes(f) ? form.features.filter((x) => x !== f) : [...form.features, f] });

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Please enter your name';
    if (!form.company.trim()) err.company = 'Please enter your company name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address';
    if (!/^[+\d][\d\s()-]{6,}$/.test(form.phone)) err.phone = 'Enter a valid phone number';
    if (!form.type) err.type = 'Choose an organization type';
    if (!form.features.length) err.features = 'Choose at least one feature';
    setErrors(err);
    if (Object.keys(err).length) { notify('Please check the highlighted fields', 'error'); return; }
    setStatus('sending');
    setTimeout(() => {
      update((s) => ({ enquiries: [...s.enquiries, { ...form, at: new Date().toISOString() }] }));
      setStatus('done');
    }, 900);
  };

  if (status === 'done') {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          textAlign: "center",
          py: 4
        }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}><CheckCircle2 size={72} color="#10B981" /></motion.div>
        <Typography variant="h5">Thank you, {form.name.split(' ')[0]}!</Typography>
        <Typography sx={{
          color: "text.secondary"
        }}>Your request for {form.company} has been recorded in this demo.</Typography>
        <Alert severity="info">This is a demo submission. Nothing was sent to a server or to our team. It is stored only in this browser.</Alert>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={() => { setForm(blank); setStatus('idle'); }}>Send another</Button>
          {onDone && <Button variant="contained" onClick={onDone}>Done</Button>}
        </Stack>
      </Stack>
    );
  }

  const field = (key, label, extra = {}) => (
    <TextField label={label} value={form[key]} onChange={set(key)} error={!!errors[key]} helperText={errors[key]} fullWidth required {...extra} />
  );
  return (
    <Box component="form" noValidate onSubmit={submit}>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
        {field('name', 'Name')}
        {field('company', 'Company Name')}
        {field('email', 'Email', { type: 'email' })}
        {field('phone', 'Phone', { type: 'tel' })}
      </Box>
      <Stack spacing={2} sx={{
        mt: 2
      }}>
        {field('type', 'Organization Type', { select: true, children: orgTypes.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>) })}
        <Box>
          <Typography variant="subtitle2" gutterBottom>Expected LMS Features *</Typography>
          <Stack direction="row" useFlexGap spacing={1} sx={{
            flexWrap: "wrap"
          }}>
            {features.map((f) => <Chip key={f} label={f} onClick={() => toggle(f)} color={form.features.includes(f) ? 'primary' : 'default'} variant={form.features.includes(f) ? 'filled' : 'outlined'} aria-pressed={form.features.includes(f)} />)}
          </Stack>
          {errors.features && <Typography variant="caption" color="error">{errors.features}</Typography>}
        </Box>
        <TextField label="Additional Requirements" value={form.notes} onChange={set('notes')} multiline minRows={3} fullWidth />
        <FormControlLabel control={<Checkbox checked readOnly />} label={<Typography variant="caption">I understand this is a demo form and nothing is transmitted.</Typography>} />
        <Button type="submit" variant="contained" size="large" disabled={status === 'sending'} startIcon={status === 'sending' ? <CircularProgress size={16} color="inherit" /> : <Send size={18} />}>
          {status === 'sending' ? 'Submitting…' : 'Submit demo enquiry'}
        </Button>
      </Stack>
    </Box>
  );
}
