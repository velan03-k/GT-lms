import { useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Award, Download, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmptyState, GlassCard, PageHeader } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import { getCourse } from '../../data/courses';
import { downloadCertificate } from '../../services/certificate';
import { formatDate } from '../../utils/scroll';

const certId = (courseId, date) => `LS-${courseId.toUpperCase().slice(0, 6)}-${new Date(date).getTime().toString(36).toUpperCase().slice(-6)}`;

function Certificate({ data }) {
  const size = (n) => `${n}cqw`;
  return (
    <Box sx={{ containerType: 'inline-size', width: '100%' }}>
      <Box sx={{ aspectRatio: '297/210', bgcolor: '#FDFCFF', color: '#1B1840', border: `${size(1)} solid #7C3AED`, p: size(1.2), borderRadius: 1 }}>
        <Stack
          sx={{
            alignItems: "center",
            justifyContent: "space-evenly",
            textAlign: "center",
            height: '100%',
            border: '2px solid #EC4899',
            px: size(4),
            py: size(2),
            background: 'radial-gradient(circle at 0 0,rgba(124,58,237,.14),transparent 40%),radial-gradient(circle at 100% 100%,rgba(6,182,212,.18),transparent 40%)'
          }}>
          <Typography sx={{ fontFamily: 'Poppins', fontWeight: 700, color: '#7C3AED', fontSize: size(3) }}>LearnSphere</Typography>
          <Typography sx={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: size(4.6) }}>Certificate of Completion</Typography>
          <Typography sx={{ fontSize: size(2) }}>This certifies that</Typography>
          <Typography sx={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', color: '#2563EB', fontSize: size(5), borderBottom: '1px solid #C4B5FD', px: size(6) }}>{data.name}</Typography>
          <Typography sx={{ fontSize: size(2) }}>has successfully completed</Typography>
          <Typography sx={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: size(3) }}>{data.course}</Typography>
          <Typography sx={{ fontSize: size(1.8) }}>{data.date} · ID {data.id}</Typography>
          <Typography sx={{ fontSize: size(1.4), color: '#6B6890' }}>Sample certificate from a product demonstration</Typography>
        </Stack>
      </Box>
    </Box>
  );
}

export default function Certificates() {
  const navigate = useNavigate();
  const { state, stats, notify } = useApp();
  const [preview, setPreview] = useState(null);
  const certs = stats.completed.map((id) => {
    const at = state.enrolled[id].completedAt || state.enrolled[id].enrolledAt;
    return { key: id, name: state.profile.name, course: getCourse(id).title, date: formatDate(at), id: certId(id, at) };
  });
  const download = (c) => {
    try { downloadCertificate(c); notify('Certificate PDF generated'); } catch { notify('Could not create the PDF in this browser', 'error'); }
  };
  return (
    <>
      <PageHeader title="Certificates" subtitle="Proof of your completed courses" />
      {!certs.length && <EmptyState title="No certificates yet" text="Complete every lesson in a course to earn one." action={<Button variant="contained" startIcon={<Award size={18} />} onClick={() => navigate('/app/my-courses')}>Continue learning</Button>} />}
      <StaggerGrid min={340}>
        {certs.map((c) => (
          <GlassCard key={c.key} hover sx={{ p: 1.5 }}>
            <Certificate data={c} />
            <Typography
              variant="h6"
              sx={{
                fontSize: 16,
                mt: 1.5
              }}>{c.course}</Typography>
            <Typography variant="body2" sx={{
              color: "text.secondary"
            }}>{c.name} · {c.date}</Typography>
            <Typography variant="caption">ID: {c.id}</Typography>
            <Stack direction="row" spacing={1} sx={{
              mt: 1
            }}>
              <Button variant="outlined" startIcon={<Eye size={16} />} onClick={() => setPreview(c)}>Preview</Button>
              <Button variant="contained" startIcon={<Download size={16} />} onClick={() => download(c)}>Download PDF</Button>
            </Stack>
          </GlassCard>
        ))}
      </StaggerGrid>
      <Dialog open={!!preview} onClose={() => setPreview(null)} fullWidth maxWidth="md">
        {preview && (
          <>
            <DialogContent sx={{ p: { xs: 1, sm: 2 } }}><Certificate data={preview} /></DialogContent>
            <DialogActions sx={{ p: 2 }}><Button onClick={() => setPreview(null)}>Close</Button><Button variant="contained" onClick={() => download(preview)}>Download PDF</Button></DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}
