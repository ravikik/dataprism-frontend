import { createTheme, alpha } from '@mui/material/styles';

export function createAppTheme(darkMode: boolean) {
  const primary = '#4F46E5';
  const secondary = '#0891B2';

  const lightBg = {
    default: '#F4F2EE',
    paper: '#FAFAF8',
  };
  const lightDivider = '#E7E5E0';

  return createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: primary },
      secondary: { main: secondary },
      background: darkMode
        ? { default: '#18181B', paper: '#27272A' }
        : lightBg,
      divider: darkMode ? alpha('#FFFFFF', 0.08) : lightDivider,
      ...(darkMode
        ? {}
        : {
            text: {
              primary: '#1C1917',
              secondary: '#78716C',
            },
          }),
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none' as const,
            fontWeight: 600,
            borderRadius: 8,
          },
          contained: {
            boxShadow: darkMode ? 'none' : '0 1px 2px rgba(0,0,0,0.05)',
            '&:hover': {
              boxShadow: darkMode ? 'none' : '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
            },
          },
          outlined: darkMode
            ? {}
            : {
                borderColor: lightDivider,
                '&:hover': {
                  borderColor: '#D6D3CE',
                  backgroundColor: alpha(primary, 0.04),
                },
              },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
          elevation0: darkMode
            ? { border: `1px solid ${alpha('#FFFFFF', 0.08)}` }
            : { border: `1px solid ${lightDivider}`, backgroundColor: lightBg.paper },
          elevation1: darkMode
            ? { boxShadow: '0 1px 3px rgba(0,0,0,0.4)', border: `1px solid ${alpha('#FFFFFF', 0.06)}` }
            : { boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)', border: `1px solid ${lightDivider}`, backgroundColor: lightBg.paper },
        },
      },
      MuiChip: {
        styleOverrides: { root: { borderRadius: 6, fontWeight: 500 } },
      },
      MuiTextField: darkMode
        ? {}
        : {
            styleOverrides: {
              root: {
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#FFFFFF',
                  '& fieldset': { borderColor: lightDivider },
                  '&:hover fieldset': { borderColor: '#D6D3CE' },
                },
              },
            },
          },
      MuiTableCell: darkMode
        ? {}
        : { styleOverrides: { root: { borderColor: lightDivider } } },
      MuiAlert: darkMode
        ? {}
        : {
            styleOverrides: {
              standardInfo: { backgroundColor: alpha(secondary, 0.06), border: `1px solid ${alpha(secondary, 0.15)}` },
              standardSuccess: { backgroundColor: alpha('#10B981', 0.06), border: `1px solid ${alpha('#10B981', 0.15)}` },
              standardWarning: { backgroundColor: alpha('#F59E0B', 0.06), border: `1px solid ${alpha('#F59E0B', 0.15)}` },
              standardError: { backgroundColor: alpha('#EF4444', 0.06), border: `1px solid ${alpha('#EF4444', 0.15)}` },
            },
          },
    },
  });
}
