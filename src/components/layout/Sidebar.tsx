import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box, List, ListItemButton, ListItemIcon, ListItemText,
  Tooltip, Typography, alpha,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ChatIcon from '@mui/icons-material/Chat';
import SecurityIcon from '@mui/icons-material/Security';
import DescriptionIcon from '@mui/icons-material/Description';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import PresentToAllIcon from '@mui/icons-material/PresentToAll';
import AccountTreeIcon from '@mui/icons-material/AccountTree';

const SIDEBAR_WIDTH = 220;

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  children?: { label: string; path: string; icon: React.ReactNode }[];
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/', icon: <HomeIcon /> },
  { label: 'Chat', path: '/chat', icon: <ChatIcon /> },
  { label: 'Governance', path: '/governance', icon: <SecurityIcon /> },
  { label: 'Pipelines', path: '/pipelines', icon: <AccountTreeIcon /> },
  { label: 'Demo Plan', path: '/demo', icon: <PresentToAllIcon /> },
  {
    label: 'Documentation', path: '/docs', icon: <DescriptionIcon />,
    children: [
      { label: 'vs Genie', path: '/docs/comparison', icon: <CompareArrowsIcon /> },
      { label: 'Azure AD SSO', path: '/docs/azure-ad-sso', icon: <VerifiedUserIcon /> },
      { label: 'MCP Servers', path: '/docs/mcp', icon: <CodeIcon /> },
      { label: 'Caching', path: '/docs/caching', icon: <StorageIcon /> },
    ],
  },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        minWidth: SIDEBAR_WIDTH,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        borderRight: 1,
        borderColor: 'divider',
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          borderBottom: 1,
          borderColor: 'divider',
          minHeight: 48,
          cursor: 'pointer',
        }}
        onClick={() => navigate('/')}
      >
        <AutoAwesomeIcon sx={{ color: 'primary.main', fontSize: 22 }} />
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '-0.01em' }}
        >
          DataPrism AI
        </Typography>
      </Box>

      {/* Navigation */}
      <List sx={{ flex: 1, px: 1, py: 1.5 }}>
        {navItems.map(item => {
          const active = item.path === '/'
            ? location.pathname === '/'
            : location.pathname === item.path;
          const parentActive = item.children?.some(c => location.pathname === c.path);
          const highlighted = active || parentActive;

          return (
            <Box key={item.path}>
              <Tooltip title={item.label} placement="right" arrow>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    py: 1,
                    px: 1.5,
                    bgcolor: highlighted ? (theme) => alpha(theme.palette.primary.main, 0.12) : 'transparent',
                    color: highlighted ? 'primary.main' : 'text.secondary',
                    '&:hover': {
                      bgcolor: (theme) => highlighted
                        ? alpha(theme.palette.primary.main, 0.16)
                        : alpha(theme.palette.primary.main, 0.06),
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      variant: 'body2',
                      fontWeight: highlighted ? 600 : 500,
                    }}
                  />
                </ListItemButton>
              </Tooltip>
              {item.children && (active || parentActive) && (
                <List disablePadding sx={{ pl: 2.5 }}>
                  {item.children.map(child => {
                    const childActive = location.pathname === child.path;
                    return (
                      <ListItemButton
                        key={child.path}
                        onClick={() => navigate(child.path)}
                        sx={{
                          borderRadius: 2,
                          mb: 0.25,
                          py: 0.5,
                          px: 1.5,
                          bgcolor: childActive ? (theme) => alpha(theme.palette.primary.main, 0.12) : 'transparent',
                          color: childActive ? 'primary.main' : 'text.secondary',
                          '&:hover': {
                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.06),
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 28, color: 'inherit' }}>
                          {child.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={child.label}
                          primaryTypographyProps={{
                            variant: 'body2',
                            fontSize: '0.8rem',
                            fontWeight: childActive ? 600 : 500,
                          }}
                        />
                      </ListItemButton>
                    );
                  })}
                </List>
              )}
            </Box>
          );
        })}
      </List>

      {/* Footer */}
      <Box sx={{ px: 2, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
          DataPrism AI v1.0 Beta
        </Typography>
      </Box>
    </Box>
  );
}

export { SIDEBAR_WIDTH };
