import { createTheme, alpha } from '@mui/material/styles';

export const colors = {
  purple: '#7C3AED', blue: '#2563EB', indigo: '#6366F1',
  pink: '#EC4899', cyan: '#06B6D4', violet: '#8B5CF6',
  lightBg: '#F5F3FF', surface: '#FFFFFF', darkBg: '#101126', sidebar: '#17172F',
};

export const gradients = {
  primary: 'linear-gradient(135deg,#7C3AED 0%,#2563EB 100%)',
  pink: 'linear-gradient(135deg,#EC4899 0%,#7C3AED 100%)',
  cyan: 'linear-gradient(135deg,#2563EB 0%,#06B6D4 100%)',
  indigo: 'linear-gradient(135deg,#6366F1 0%,#8B5CF6 100%)',
  sunset: 'linear-gradient(135deg,#7C3AED 0%,#EC4899 100%)',
};

export function makeTheme(mode) {
  const dark = mode === 'dark';
  const heading = { fontFamily: 'Poppins, sans-serif', letterSpacing: '-0.02em' };
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? '#A78BFA' : colors.purple, contrastText: '#fff' },
      secondary: { main: colors.pink },
      info: { main: colors.cyan },
      background: { default: dark ? colors.darkBg : colors.lightBg, paper: dark ? '#1A1B36' : colors.surface },
      text: { primary: dark ? '#F1F0FF' : '#1B1840', secondary: dark ? '#B4B3D6' : '#5B5980' },
      divider: dark ? 'rgba(167,139,250,.18)' : 'rgba(124,58,237,.14)',
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: 'Inter, system-ui, sans-serif',
      h1: { ...heading, fontWeight: 700 }, h2: { ...heading, fontWeight: 700 },
      h3: { ...heading, fontWeight: 700 }, h4: { ...heading, fontWeight: 700 },
      h5: { ...heading, fontWeight: 600 }, h6: { ...heading, fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 999, paddingInline: 20, minHeight: 40, transition: 'transform .2s, box-shadow .25s, filter .25s', '&:hover': { transform: 'translateY(-1px) scale(1.02)' } },
          containedPrimary: { background: gradients.primary, '&:hover': { boxShadow: `0 8px 24px ${alpha(colors.purple, 0.45)}` }, '&.Mui-disabled': { background: 'rgba(128,128,160,.25)' } },
          containedSecondary: { background: gradients.pink, '&:hover': { boxShadow: `0 8px 24px ${alpha(colors.pink, 0.45)}` } },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiDialog: { styleOverrides: { paper: { borderRadius: 20 } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } },
      MuiLinearProgress: {
        styleOverrides: {
          root: { height: 8, borderRadius: 8, backgroundColor: alpha(colors.indigo, 0.18) },
          bar: { borderRadius: 8, background: gradients.sunset, transition: 'transform .8s cubic-bezier(.2,.8,.2,1)' },
        },
      },
    },
  });
}
