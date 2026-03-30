import { ReactNode } from 'react';
import {
  Box, AppBar, Toolbar, Typography, IconButton, Tooltip, Chip,
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import Sidebar from './Sidebar';

interface AppShellProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  children: ReactNode;
}

export default function AppShell({ darkMode, onToggleDarkMode, children }: AppShellProps) {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Toolbar variant="dense" sx={{ minHeight: 48, gap: 1 }}>
            <Box sx={{ flex: 1 }} />
            <Chip
              label="Beta"
              size="small"
              color="primary"
              variant="outlined"
              sx={{ fontSize: '0.65rem', height: 20 }}
            />
            <Tooltip title={darkMode ? 'Light mode' : 'Dark mode'}>
              <IconButton size="small" onClick={onToggleDarkMode} sx={{ color: 'text.secondary' }}>
                {darkMode ? <LightModeIcon sx={{ fontSize: 20 }} /> : <DarkModeIcon sx={{ fontSize: 20 }} />}
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
