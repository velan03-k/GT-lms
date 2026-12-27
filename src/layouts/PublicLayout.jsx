import { useEffect, useState } from 'react';
import { AppBar, Box, Button, Container, Drawer, IconButton, Stack, Toolbar, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun } from 'lucide-react';
import { Logo } from '../components/common/ui';
import { useApp } from '../context/AppContext';
import { scrollToSection } from '../utils/scroll';

const links = [['Home', 'home'], ['Features', 'features'], ['Courses', 'courses'], ['About', 'about'], ['Contact', 'contact']];

export default function PublicLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { state, toggleTheme, session } = useApp();
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const go = (id) => {
    setDrawer(false);
    if (pathname === '/') setTimeout(() => scrollToSection(id), 50);
    else navigate('/', { state: { section: id } });
  };

  return (
    <Box>
      <AppBar position="fixed" elevation={0} color="transparent" sx={(t) => ({ transition: 'background .3s, box-shadow .3s', backdropFilter: 'blur(16px)', background: alpha(t.palette.background.default, scrolled ? 0.88 : 0.45), boxShadow: scrolled ? '0 8px 30px rgba(76,29,149,.12)' : 'none' })}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1 }}>
            <Box component="button" onClick={() => go('home')} aria-label="LearnSphere home" sx={{ all: 'unset', cursor: 'pointer' }}><Logo /></Box>
            <Box sx={{
              flex: 1
            }} />
            <Stack direction="row" sx={{ display: { xs: 'none', md: 'flex' } }}>
              {links.map(([l, id]) => <Button key={id} color="inherit" onClick={() => go(id)}>{l}</Button>)}
            </Stack>
            <IconButton onClick={toggleTheme} aria-label="Toggle theme">{state.theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</IconButton>
            <Button color="inherit" onClick={() => navigate(session ? '/app' : '/login')} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>{session ? 'Dashboard' : 'Login'}</Button>
            <Button variant="contained" onClick={() => navigate(session ? '/app' : '/login')} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>Try Live Demo</Button>
            <IconButton onClick={() => setDrawer(true)} aria-label="Open menu" sx={{ display: { md: 'none' } }}><Menu size={22} /></IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)}>
        <Stack spacing={1} sx={{ width: 250, p: 2 }}>
          {links.map(([l, id]) => <Button key={id} color="inherit" onClick={() => go(id)} sx={{ justifyContent: 'flex-start' }}>{l}</Button>)}
          <Button variant="outlined" onClick={() => navigate('/login')}>Login</Button>
          <Button variant="contained" onClick={() => navigate(session ? '/app' : '/login')}>Try Live Demo</Button>
        </Stack>
      </Drawer>

      <main><Outlet /></main>

      <Box component="footer" sx={{ bgcolor: '#17172F', color: '#C9C8E8', py: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', sm: '2fr 1fr 1fr' } }}>
            <Box><Logo light /><Typography
              sx={{
                mt: 2,
                maxWidth: 360
              }}>Learn Smarter. Grow Faster. Achieve More.</Typography></Box>
            <Stack sx={{
              alignItems: "flex-start"
            }}><Typography
              sx={{
                fontWeight: 700,
                color: "#fff"
              }}>Explore</Typography>{links.map(([l, id]) => <Button key={id} color="inherit" size="small" onClick={() => go(id)}>{l}</Button>)}</Stack>
            <Stack sx={{
              alignItems: "flex-start"
            }}><Typography
              sx={{
                fontWeight: 700,
                color: "#fff"
              }}>Get started</Typography>
              <Button color="inherit" size="small" onClick={() => navigate('/login')}>Live demo</Button>
              <Button color="inherit" size="small" onClick={() => navigate('/request-demo')}>Request a Custom LMS</Button>
            </Stack>
          </Box>
          <Typography
            variant="caption"
            sx={{
              display: "block",
              mt: 4
            }}>© {new Date().getFullYear()} LearnSphere. Interactive product demonstration with sample data.</Typography>
        </Container>
      </Box>
    </Box>
  );
}
