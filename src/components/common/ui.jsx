import { useEffect, useState } from 'react';
import { Box, Paper, Stack, Typography, Skeleton, Avatar } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'motion/react';
import { Inbox, GraduationCap } from 'lucide-react';
import { gradients } from '../../theme/theme';
import { CountUp, StaggerGrid } from '../animations/Motion';

export function Logo({ light }) {
  return (
    <Stack direction="row" spacing={1.2} sx={{
      alignItems: "center"
    }}>
      <Box sx={{ width: 38, height: 38, borderRadius: '12px', background: gradients.sunset, display: 'grid', placeItems: 'center', color: '#fff', flexShrink: 0 }}>
        <GraduationCap size={22} />
      </Box>
      <Typography variant="h6" component="span" sx={{ color: light ? '#fff' : 'text.primary', fontWeight: 700 }}>LearnSphere</Typography>
    </Stack>
  );
}

export function GlassCard({ children, hover, sx, ...props }) {
  return (
    <Paper
      elevation={0}
      className={hover ? 'hover-card' : undefined}
      sx={[(t) => ({
        p: 2.5, borderRadius: '20px', minWidth: 0,
        background: alpha(t.palette.background.paper, 0.82), backdropFilter: 'blur(16px)',
        border: `1px solid ${t.palette.divider}`,
        boxShadow: t.palette.mode === 'dark' ? '0 10px 30px rgba(0,0,0,.3)' : '0 10px 30px rgba(76,29,149,.08)',
        transition: 'transform .25s, box-shadow .25s, border-color .25s',
        ...(hover && { '&:hover': { transform: 'translateY(-6px)', borderColor: alpha('#8B5CF6', 0.6), boxShadow: '0 18px 40px rgba(124,58,237,.22)' } }),
      }), sx]}
      {...props}
    >
      {children}
    </Paper>
  );
}

export function IconTile({ icon: Icon, gradient = 'primary', size = 48 }) {
  return (
    <Box sx={{ width: size, height: size, borderRadius: '14px', background: gradients[gradient], color: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
      <Icon size={size / 2} />
    </Box>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{
        justifyContent: "space-between",
        alignItems: { sm: 'center' },
        mb: 3
      }}>
      <Box>
        <Typography variant="h4" component="h1" sx={{ fontSize: { xs: 26, md: 32 } }}><span className="gradient-text">{title}</span></Typography>
        {subtitle && <Typography sx={{
          color: "text.secondary"
        }}>{subtitle}</Typography>}
      </Box>
      {action}
    </Stack>
  );
}

export function StatRow({ items }) {
  return (
    <StaggerGrid min={180} gap={2}>
      {items.map((s) => (
        <GlassCard key={s.label} hover>
          <Stack direction="row" spacing={1.5} sx={{
            alignItems: "center"
          }}>
            <IconTile icon={s.icon} gradient={s.gradient} />
            <Box>
              <Typography variant="h5"><CountUp value={s.value} suffix={s.suffix} /></Typography>
              <Typography variant="body2" sx={{
                color: "text.secondary"
              }}>{s.label}</Typography>
            </Box>
          </Stack>
        </GlassCard>
      ))}
    </StaggerGrid>
  );
}

export function ProgressRing({ value, size = 120 }) {
  const r = 45;
  const c = 2 * Math.PI * r;
  return (
    <Box sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={`${value}% complete`}>
        <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#EC4899" /><stop offset="1" stopColor="#06B6D4" /></linearGradient></defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(139,92,246,.2)" strokeWidth="9" />
        <motion.circle cx="50" cy="50" r={r} fill="none" stroke="url(#ring)" strokeWidth="9" strokeLinecap="round" transform="rotate(-90 50 50)" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / 100) }} transition={{ duration: 1.2, ease: 'easeOut' }} />
      </svg>
      <Typography variant="h5" sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>{value}%</Typography>
    </Box>
  );
}

export function EmptyState({ title, text, action }) {
  return (
    <GlassCard sx={{ textAlign: 'center', py: 6 }}>
      <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 180 }}>
        <Box className="float" sx={{ display: 'inline-block', mb: 2 }}><IconTile icon={Inbox} gradient="indigo" size={64} /></Box>
      </motion.div>
      <Typography variant="h6">{title}</Typography>
      <Typography
        sx={{
          color: "text.secondary",
          mb: 2
        }}>{text}</Typography>
      {action}
    </GlassCard>
  );
}

export function useFakeLoading(ms = 450) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), ms); return () => clearTimeout(t); }, [ms]);
  return loading;
}

export function SkeletonGrid() {
  return (
    <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))' }}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} variant="rounded" height={300} animation="wave" sx={{ borderRadius: '20px' }} />)}
    </Box>
  );
}

export function PersonAvatar({ name, color, src, size = 44 }) {
  return (
    <Avatar src={src || undefined} alt={name} sx={{ width: size, height: size, bgcolor: color, background: src ? undefined : color || gradients.sunset, color: '#fff', fontSize: size * 0.36, fontWeight: 700 }}>
      {name.replace('Dr. ', '').split(' ').map((w) => w[0]).slice(0, 2).join('')}
    </Avatar>
  );
}
