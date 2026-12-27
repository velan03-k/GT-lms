import { useEffect, useState } from 'react';
import { Autocomplete, Badge, Box, Button, Chip, Dialog, DialogContent, DialogTitle, Divider, Drawer, Fab, IconButton, InputAdornment, ListItemIcon, Menu, MenuItem, MenuList, Popover, Stack, TextField, Typography, useMediaQuery } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Settings, LogOut, Search, Bell, HelpCircle, Moon, Sun, Menu as MenuIcon, PanelLeftClose, PanelLeftOpen, Sparkles, Info, X } from 'lucide-react';
import { PersonAvatar } from '../components/common/ui';
import Sidebar from '../components/navigation/Sidebar';
import EnquiryForm from '../components/forms/EnquiryForm';
import { useApp } from '../context/AppContext';
import { courses } from '../data/courses';
import { gradients } from '../theme/theme';

const helpItems = [
  ['How do I continue a course?', 'Open My Courses and choose Continue Learning.'],
  ['How do I earn a certificate?', 'Mark every lesson in a course as complete.'],
  ['Is anything sent to a server?', 'No. All actions are simulated and saved in this browser only.'],
  ['How do I start over?', 'Use Reset Demo Data in Settings or in the demo info panel.'],
];

export default function StudentLayout() {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('lg'));
  const navigate = useNavigate();
  const location = useLocation();
  const { state, update, logout, reset, toggleTheme, notify } = useApp();
  const [mini, setMini] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [bell, setBell] = useState(null);
  const [profileMenu, setProfileMenu] = useState(null);
  const [help, setHelp] = useState(false);
  const [info, setInfo] = useState(null);
  const [enquiry, setEnquiry] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const unread = state.notifications.filter((n) => !n.read).length;
  const width = mini ? 76 : 244;
  const smallUp = useMediaQuery(theme.breakpoints.up('sm'), { noSsr: true });

  useEffect(() => {
    window.scrollTo(0, 0);
    setBell(null); setProfileMenu(null); setInfo(null); setHelp(false); setDrawer(false); setEnquiry(false);
  }, [location.pathname]);

  const signOut = () => { logout(); notify('You have been logged out', 'info'); navigate('/login', { replace: true }); };
  const markRead = (id) => update((s) => ({ notifications: s.notifications.map((n) => (!id || n.id === id ? { ...n, read: true } : n)) }));

  const search = (
    <Autocomplete
      key={location.pathname}
      options={courses}
      getOptionLabel={(c) => c.title}
      onChange={(_, c) => { if (c) { setMobileSearch(false); navigate(`/app/courses/${c.id}`); } }}
      noOptionsText="No matching courses"
      forcePopupIcon={false}
      sx={{ width: '100%', maxWidth: 420 }}
      renderInput={(params) => (
        <TextField {...params} size="small" placeholder="Search courses…" slotProps={{ ...params.slotProps, htmlInput: { ...(params.slotProps?.htmlInput ?? params.inputProps), 'aria-label': 'Search courses' }, input: { ...(params.slotProps?.input ?? params.InputProps), startAdornment: <InputAdornment position="start"><Search size={16} /></InputAdornment> } }} />
      )}
    />
  );

  return (
    <Box sx={{ minHeight: '100vh', position: 'relative' }}>
      <Box aria-hidden sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', background: 'radial-gradient(600px 400px at 90% 0%,rgba(236,72,153,.13),transparent),radial-gradient(700px 500px at 30% 100%,rgba(6,182,212,.13),transparent),radial-gradient(600px 400px at 30% 0%,rgba(124,58,237,.12),transparent)' }} />
      {desktop ? (
        <Box component="aside" sx={{ position: 'fixed', top: 0, bottom: 0, left: 0, width, transition: 'width .3s', zIndex: 20 }}><Sidebar mini={mini} onLogout={signOut} /></Box>
      ) : (
        <Drawer open={drawer} onClose={() => setDrawer(false)} slotProps={{ paper: { sx: { width: 260, border: 0 } } }}><Sidebar onNavigate={() => setDrawer(false)} onLogout={signOut} /></Drawer>
      )}

      <Box sx={{ ml: desktop ? `${width}px` : 0, transition: 'margin .3s', position: 'relative' }}>
        <Box component="header" sx={{ position: 'sticky', top: 0, zIndex: 10, px: { xs: 1, md: 3 }, py: 1.2, display: 'flex', alignItems: 'center', gap: { xs: 0, sm: 1 }, backdropFilter: 'blur(16px)', bgcolor: alpha(theme.palette.background.default, 0.82), borderBottom: 1, borderColor: 'divider' }}>
          <IconButton aria-label={desktop ? 'Collapse sidebar' : 'Open menu'} onClick={() => (desktop ? setMini(!mini) : setDrawer(true))}>
            {desktop ? (mini ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />) : <MenuIcon size={22} />}
          </IconButton>
          <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }}>{search}</Box>
          <Box sx={{ flex: 1, display: { md: 'none' } }} />
          <IconButton sx={{ display: { md: 'none' } }} aria-label="Search" onClick={() => setMobileSearch(!mobileSearch)}><Search size={20} /></IconButton>
          <Chip icon={<Info size={14} />} label="Interactive Demo" size="small" color="secondary" variant="outlined" onClick={(e) => setInfo(e.currentTarget)} sx={{ '& .MuiChip-label': { display: { xs: 'none', sm: 'block' } }, '& .MuiChip-icon': { mx: { xs: 0.6, sm: 0.5 } } }} aria-label="Interactive Demo information" />
          <IconButton aria-label={`Notifications, ${unread} unread`} onClick={(e) => setBell(e.currentTarget)}><Badge badgeContent={unread} color="secondary"><Bell size={20} /></Badge></IconButton>
          <IconButton aria-label="Help center" onClick={() => setHelp(true)} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}><HelpCircle size={20} /></IconButton>
          <IconButton aria-label="Toggle theme" onClick={toggleTheme}>{state.theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</IconButton>
          <IconButton aria-label="Profile menu" onClick={(e) => setProfileMenu(e.currentTarget)}><PersonAvatar name={state.profile.name} src={state.profile.avatar} size={34} /></IconButton>
        </Box>
        {mobileSearch && !desktop && <Box sx={{ px: 2, pt: 1.5, display: { md: 'none' } }}>{search}</Box>}

        <Box component="main" sx={{ p: { xs: 2, md: 3 }, pb: 12, maxWidth: 1320, mx: 'auto' }}>
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Outlet />
          </motion.div>
        </Box>
      </Box>

      <Popover open={!!bell} anchorEl={bell} onClose={() => setBell(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Box sx={{ width: 320, maxWidth: '90vw' }}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              p: 1.5
            }}>
            <Typography variant="h6">Notifications</Typography>
            <Button size="small" onClick={() => markRead()}>Mark all as read</Button>
          </Stack>
          <Divider />
          <MenuList>
          {state.notifications.map((n) => (
            <MenuItem key={n.id} sx={{ whiteSpace: 'normal', gap: 1.5, alignItems: 'flex-start' }} onClick={() => { markRead(n.id); setBell(null); navigate(n.to); }}>
              <Box sx={{ width: 8, height: 8, mt: 0.8, borderRadius: 4, flexShrink: 0, bgcolor: n.read ? 'transparent' : 'secondary.main' }} />
              <Box><Typography variant="body2" sx={{
                fontWeight: n.read ? 400 : 700
              }}>{n.title}</Typography><Typography variant="caption" sx={{
                color: "text.secondary"
              }}>{n.body}</Typography></Box>
            </MenuItem>
          ))}
          </MenuList>
        </Box>
      </Popover>

      <Menu anchorEl={profileMenu} open={!!profileMenu} onClose={() => setProfileMenu(null)}>
        <Box
          sx={{
            px: 2,
            py: 1
          }}><Typography sx={{
          fontWeight: 700
        }}>{state.profile.name}</Typography><Typography variant="caption">{state.profile.email}</Typography></Box>
        <Divider />
        {[['My Profile', '/app/profile', User], ['Settings', '/app/settings', Settings]].map(([l, to, Icon]) => (
          <MenuItem key={to} onClick={() => { setProfileMenu(null); navigate(to); }}><ListItemIcon><Icon size={17} /></ListItemIcon>{l}</MenuItem>
        ))}
        <MenuItem onClick={() => { setProfileMenu(null); setHelp(true); }}><ListItemIcon><HelpCircle size={17} /></ListItemIcon>Help center</MenuItem>
        <MenuItem onClick={signOut}><ListItemIcon><LogOut size={17} /></ListItemIcon>Logout</MenuItem>
      </Menu>

      <Popover open={!!info} anchorEl={info} onClose={() => setInfo(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Box sx={{ width: 300, maxWidth: '90vw', p: 2 }}>
          <Typography variant="h6">About this demo</Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              my: 1
            }}>All information here is sample data. Enrollments, submissions, messages and enquiries are simulated and saved only in this browser.</Typography>
          <Button variant="outlined" size="small" onClick={() => { reset(); setInfo(null); }}>Reset demo</Button>
        </Box>
      </Popover>

      <Dialog open={help} onClose={() => setHelp(false)} fullWidth maxWidth="sm">
        <DialogTitle>Help center</DialogTitle>
        <DialogContent>
          {helpItems.map(([q, a]) => <Box key={q} sx={{
            mb: 2
          }}><Typography sx={{
            fontWeight: 700
          }}>{q}</Typography><Typography sx={{
            color: "text.secondary"
          }}>{a}</Typography></Box>)}
          <Button variant="contained" onClick={() => { setHelp(false); navigate('/app/messages'); }}>Message an instructor</Button>
        </DialogContent>
      </Dialog>

      <Dialog open={!state.welcomeSeen} onClose={() => update(() => ({ welcomeSeen: true }))} maxWidth="xs" fullWidth slotProps={{ paper: { sx: { textAlign: 'center', overflow: 'hidden' } } }}>
        <Box className="animated-gradient" sx={{ py: 4, color: '#fff' }}><motion.div initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 160 }}><Sparkles size={56} /></motion.div></Box>
        <DialogContent>
          <Typography variant="h5" gutterBottom>Welcome to LearnSphere Demo!</Typography>
          <Typography
            sx={{
              color: "text.secondary",
              mb: 3
            }}>Explore the features and experience how your organization's LMS could look.</Typography>
          <Button variant="contained" size="large" onClick={() => update(() => ({ welcomeSeen: true }))}>Start Exploring</Button>
        </DialogContent>
      </Dialog>

      <Dialog open={enquiry} onClose={() => setEnquiry(false)} fullWidth maxWidth="sm" fullScreen={!smallUp}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>Request a Custom LMS<IconButton aria-label="Close" onClick={() => setEnquiry(false)}><X size={20} /></IconButton></DialogTitle>
        <DialogContent sx={{ pt: '8px !important' }}><EnquiryForm onDone={() => setEnquiry(false)} /></DialogContent>
      </Dialog>

      <Fab variant="extended" color="secondary" onClick={() => setEnquiry(true)} aria-label="Want a customized LMS?" sx={{ position: 'fixed', right: 16, bottom: 16, background: gradients.pink, color: '#fff', textTransform: 'none', zIndex: 15, minWidth: 48 }}>
        <Sparkles size={18} /><Box component="span" sx={{ ml: 1, display: { xs: 'none', sm: 'inline' } }}>Want a customized LMS?</Box>
      </Fab>
    </Box>
  );
}
