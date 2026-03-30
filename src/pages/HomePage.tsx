import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Paper, Chip, Stack, Button, alpha,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import DescriptionIcon from '@mui/icons-material/Description';
import StorageIcon from '@mui/icons-material/Storage';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloudIcon from '@mui/icons-material/Cloud';
import BarChartIcon from '@mui/icons-material/BarChart';
import SecurityIcon from '@mui/icons-material/Security';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const features = [
  {
    icon: <AutoAwesomeIcon sx={{ fontSize: 28 }} />,
    title: 'AI-Powered Queries',
    description: 'Ask questions in natural language and get SQL queries, analytics insights, and data visualizations.',
  },
  {
    icon: <StorageIcon sx={{ fontSize: 28 }} />,
    title: 'Databricks Integration',
    description: 'Connect to your Databricks workspace and execute queries directly against your data lakehouse.',
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 28 }} />,
    title: 'Data Catalog Governance',
    description: 'Track data lineage, manage permissions, view audit logs, and monitor data quality across multiple catalogs.',
  },
  {
    icon: <AccountTreeIcon sx={{ fontSize: 28 }} />,
    title: 'Data Lineage & Classification',
    description: 'Visualize data lineage, identify PII, check compliance tags (GDPR, HIPAA), and validate data quality.',
  },
  {
    icon: <CloudIcon sx={{ fontSize: 28 }} />,
    title: 'AWS Infrastructure',
    description: 'Query your AWS resources, costs, and operational insights across your cloud environment.',
  },
  {
    icon: <BarChartIcon sx={{ fontSize: 28 }} />,
    title: 'Data Visualization',
    description: 'Auto-generate interactive charts and tables from your query results for quick analysis.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'auto',
        pt: 3,
        px: 3,
        pb: 3,
      }}
    >
      {/* Hero — compact top section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 4,
          flex: '0 0 auto',
        }}
      >
        <AutoAwesomeIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ mb: 0.5 }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            DataPrism AI
          </Typography>
          <Chip label="Beta" color="primary" variant="outlined" size="small" sx={{ height: 20 }} />
        </Stack>
        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, textAlign: 'center', mb: 3, lineHeight: 1.6 }}>
          Your intelligent data companion. Ask questions in natural language
          and get instant insights powered by AI.
        </Typography>

        {/* Quick Actions */}
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            size="medium"
            startIcon={<ChatIcon />}
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/chat')}
            sx={{ px: 3, py: 1 }}
          >
            Start chatting
          </Button>
          <Button
            variant="outlined"
            size="medium"
            startIcon={<DescriptionIcon />}
            onClick={() => navigate('/docs')}
            sx={{ px: 3, py: 1 }}
          >
            Documentation
          </Button>
        </Stack>
      </Box>

      {/* Features — compact grid */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flex: '0 0 auto',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
            gap: 2.5,
            maxWidth: 1200,
            width: '100%',
          }}
        >
          {features.map(feature => (
            <Paper
              key={feature.title}
              elevation={0}
              sx={{
                p: 2.5,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                transition: 'all 0.2s',
                border: '1px solid',
                borderColor: 'divider',
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.06),
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                  boxShadow: 2,
                },
              }}
            >
              <Box
                sx={{
                  color: 'primary.main',
                  p: 1.5,
                  borderRadius: 1.5,
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                  display: 'flex',
                  flexShrink: 0,
                }}
              >
                {feature.icon}
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                  {feature.description}
                </Typography>
              </Box>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
