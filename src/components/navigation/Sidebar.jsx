import { Badge, Box, Stack, Tooltip, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutDashboard, BookOpen, Compass, Route, FileText, ClipboardCheck, Award, Trophy, MessageSquare, User, Settings, LogOut } from 'lucide-react';
import { Logo } from '../common/ui';
import { useApp } from '../../context/AppContext';
import { gradients } from '../../theme/theme';

const nav = [
  ['/app', 'Dashboard', LayoutDashboard], ['/app/my-courses', 'My Courses', BookOpen], ['/app/explore', 'Explore Courses', Compass],
  ['/app/paths', 'Learning Paths', Route], ['/app/assignments', 'Assignments', FileText], ['/app/assessments', 'Assessments', ClipboardCheck],
  ['/app/certificates', 'Certificates', Award], ['/app/achievements', 'Achievements', Trophy], ['/app/messages', 'Messages', MessageSquare],
  ['/app/profile', 'My Profile', User], ['/app/settings', 'Settings', Settings],
];

export default function Sidebar({ mini, onNavigate, onLogout }) {
  const { state } = useApp();
  const unread = state.threads.reduce((n, t) => n + t.unread, 0);
  const item = { display: 'flex', alignItems: 'center', gap: 1.5, px: 1.5, py: 1.1, borderRadius: 3, color: '#C9C8E8', textDecoration: 'none', position: 'relative', justifyContent: mini ? 'center' : 'flex-start', '&:hover': { bgcolor: 'rgba(255,255,255,.07)', color: '#fff' }, '&.active': { color: '#fff' } };
  return (
    <Box sx={{ height: '100%', bgcolor: '#17172F', p: 1.5, display: 'flex', flexDirection: 'column', overflowY: 'auto', overflowX: 'hidden' }}>
      <Box sx={{ px: mini ? 0.4 : 1, py: 1, mb: 1, overflow: 'hidden', width: mini ? 46 : 'auto' }}><Logo light /></Box>
      <Stack spacing={0.4} component="nav" aria-label="Main">
        {nav.map(([to, label, Icon]) => (
          <Tooltip key={to} title={mini ? label : ''} placement="right">
            <Box component={NavLink} to={to} end={to === '/app'} onClick={onNavigate} sx={item} aria-label={label}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId={onNavigate ? 'nav-m' : 'nav-d'} style={{ position: 'absolute', inset: 0, borderRadius: 12, background: gradients.primary }} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <Box sx={{ position: 'relative', display: 'flex' }}><Badge color="secondary" badgeContent={to === '/app/messages' ? unread : 0}><Icon size={19} /></Badge></Box>
                  {!mini && <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      position: 'relative'
                    }}>{label}</Typography>}
                </>
              )}
            </Box>
          </Tooltip>
        ))}
        <Box component="button" onClick={onLogout} sx={{ ...item, border: 0, bgcolor: 'transparent', cursor: 'pointer', font: 'inherit' }} aria-label="Logout">
          <LogOut size={19} />{!mini && <Typography variant="body2" sx={{
          fontWeight: 600
        }}>Logout</Typography>}
        </Box>
      </Stack>
    </Box>
  );
}
