import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import EnquiryForm from '../../components/forms/EnquiryForm';
import { GlassCard } from '../../components/common/ui';
import { Blobs } from '../../components/animations/Motion';

export default function RequestDemo() {
  const navigate = useNavigate();
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', pt: 12, pb: 8, minHeight: '100vh' }}>
      <Blobs opacity={0.3} />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Button startIcon={<ArrowLeft size={18} />} onClick={() => navigate('/')}>Back to home</Button>
        <Box sx={{ display: 'grid', gap: 4, mt: 2, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '2fr 3fr' } }}>
          <Box>
            <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 30, md: 42 } }}><span className="gradient-text">Request a Custom LMS</span></Typography>
            <Typography
              sx={{
                color: "text.secondary",
                my: 2
              }}>Tell us how your organization teaches and we will shape the platform around it.</Typography>
            <Stack spacing={1.5}>
              {['Your branding and domain', 'Roles and workflows that match your team', 'Integrations with the tools you use', 'A phased delivery plan'].map((t) => (
                <Stack key={t} direction="row" spacing={1} sx={{
                  alignItems: "center"
                }}><Check size={18} color="#8B5CF6" /><Typography>{t}</Typography></Stack>
              ))}
            </Stack>
          </Box>
          <GlassCard sx={{ p: { xs: 2.5, md: 4 } }}><EnquiryForm /></GlassCard>
        </Box>
      </Container>
    </Box>
  );
}
