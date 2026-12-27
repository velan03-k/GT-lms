import { Box, LinearProgress, Typography } from '@mui/material';
import { Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassCard, IconTile, PageHeader } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import { useAchievements } from '../../hooks/useAchievements';

export function Badge({ item, detail }) {
  return (
    <GlassCard hover sx={{ textAlign: 'center', height: '100%' }}>
      <motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }}>
        <Box sx={{ display: 'inline-block', position: 'relative', filter: item.unlocked ? 'drop-shadow(0 8px 16px rgba(124,58,237,.45))' : 'grayscale(1)', opacity: item.unlocked ? 1 : 0.5 }}>
          <IconTile icon={item.unlocked ? item.icon : Lock} gradient={item.gradient} size={detail ? 88 : 56} />
        </Box>
      </motion.div>
      <Typography variant="subtitle2" sx={{
        mt: 1.5
      }}>{item.title}</Typography>
      <Typography variant="caption" sx={{
        color: "text.secondary"
      }}>{item.unlocked ? 'Unlocked' : 'Locked'}{detail && ` · ${item.how}`}</Typography>
      {detail && (
        <Box sx={{
          mt: 1.5
        }}><LinearProgress variant="determinate" value={(item.value / item.goal) * 100} aria-label={`${item.title} progress`} /><Typography variant="caption">{item.value} / {item.goal}</Typography></Box>
      )}
    </GlassCard>
  );
}

export default function Achievements() {
  const list = useAchievements();
  return (
    <>
      <PageHeader title="Achievements" subtitle={`${list.filter((a) => a.unlocked).length} of ${list.length} badges unlocked`} />
      <StaggerGrid min={220}>{list.map((a) => <Badge key={a.id} item={a} detail />)}</StaggerGrid>
    </>
  );
}
