import { useState } from 'react';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock, Flame, Camera, Pencil } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GlassCard, PageHeader, PersonAvatar, StatRow } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import CourseCard from '../../components/courses/CourseCard';
import { getCourse } from '../../data/courses';

// Shrink the chosen photo so it fits comfortably in browser storage.
const shrink = (file) => new Promise((resolve, reject) => {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const s = Math.min(img.width, img.height);
    const c = document.createElement('canvas');
    c.width = c.height = 240;
    c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 240, 240);
    URL.revokeObjectURL(url);
    resolve(c.toDataURL('image/jpeg', 0.85));
  };
  img.onerror = reject;
  img.src = url;
});

export default function Profile() {
  const navigate = useNavigate();
  const { state, update, stats, notify } = useApp();
  const [draft, setDraft] = useState(null);
  const [errors, setErrors] = useState({});
  const p = state.profile;

  const photo = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const avatar = await shrink(file);
      update((s) => ({ profile: { ...s.profile, avatar } }));
      setDraft((d) => d && { ...d, avatar });
      notify('Profile photo updated');
    } catch { notify('That file is not a readable image', 'error'); }
  };
  const save = (e) => {
    e.preventDefault();
    const err = {};
    if (!draft.name.trim()) err.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(draft.email)) err.email = 'Enter a valid email';
    setErrors(err);
    if (Object.keys(err).length) return;
    update(() => ({ profile: { ...draft, name: draft.name.trim() } }));
    setDraft(null);
    notify('Profile saved');
  };

  return (
    <Stack spacing={3}>
      <PageHeader title="My Profile" subtitle="How you appear across LearnSphere" />
      <GlassCard sx={{ p: 0, overflow: 'hidden' }}>
        <Box className="animated-gradient" sx={{ height: 110 }} />
        <Box sx={{ p: 3, mt: -7 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{
            alignItems: { xs: 'flex-start', sm: 'flex-end' }
          }}>
            <Box sx={{ border: 4, borderColor: 'background.paper', borderRadius: '50%' }}><PersonAvatar name={p.name} src={p.avatar} size={96} /></Box>
            <Button component="label" size="small" variant="outlined" startIcon={<Camera size={16} />}>Change photo<input hidden type="file" accept="image/*" onChange={photo} /></Button>
            <Box sx={{
              flex: 1
            }} />
            {!draft && <Button variant="contained" startIcon={<Pencil size={16} />} onClick={() => { setErrors({}); setDraft(p); }}>Edit profile</Button>}
          </Stack>
          {draft ? (
            <Stack
              component="form"
              noValidate
              onSubmit={save}
              spacing={2}
              sx={{
                mt: 3,
                maxWidth: 520
              }}>
              <TextField label="Student name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} error={!!errors.name} helperText={errors.name} />
              <TextField label="Email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} error={!!errors.email} helperText={errors.email || 'Changes the displayed email only; demo login stays the same'} />
              <TextField label="Bio" multiline minRows={3} value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} />
              <Stack direction="row" spacing={1}><Button type="submit" variant="contained">Save changes</Button><Button onClick={() => setDraft(null)}>Cancel</Button></Stack>
            </Stack>
          ) : (
            <Box sx={{
              mt: 2
            }}><Typography variant="h5">{p.name}</Typography><Typography
              sx={{
                color: "text.secondary",
                overflowWrap: 'anywhere'
              }}>{p.email}</Typography><Typography sx={{
              mt: 1
            }}>{p.bio}</Typography></Box>
          )}
        </Box>
      </GlassCard>
      <StatRow items={[
        { label: 'Enrolled', value: stats.enrolled.length, icon: BookOpen, gradient: 'primary' },
        { label: 'Completed', value: stats.completed.length, icon: CheckCircle2, gradient: 'cyan' },
        { label: 'Learning hours', value: stats.hours, icon: Clock, gradient: 'indigo' },
        { label: 'Day streak', value: stats.streak, icon: Flame, gradient: 'pink' },
      ]} />
      <Box>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            mb: 1.5
          }}><Typography variant="h6">Enrolled courses</Typography><Button onClick={() => navigate('/app/my-courses')}>Manage</Button></Stack>
        <StaggerGrid>{stats.enrolled.map((id) => <CourseCard key={id} course={getCourse(id)} variant="progress" />)}</StaggerGrid>
      </Box>
    </Stack>
  );
}
