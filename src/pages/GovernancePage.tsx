import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Paper, Chip, Stack, Button, alpha, Grid, Divider,
} from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import HistoryIcon from '@mui/icons-material/History';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LabelIcon from '@mui/icons-material/Label';
import ChatIcon from '@mui/icons-material/Chat';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const governanceFeatures = [
  {
    icon: <AccountTreeIcon sx={{ fontSize: 32 }} />,
    title: 'Data Lineage',
    description: 'Track upstream sources and downstream consumers of your data assets.',
    examples: [
      'Show lineage for toyota_analytics.reporting.sales_summary',
      'What tables feed into the sales dashboard?',
      'Trace data flow for customer_insights schema',
    ],
    color: '#10b981',
  },
  {
    icon: <VerifiedUserIcon sx={{ fontSize: 32 }} />,
    title: 'Access Permissions',
    description: 'View and audit access grants for tables, schemas, and catalogs.',
    examples: [
      'Who has access to toyota_production.sales?',
      'List all permissions for customer_insights.customers',
      'Show groups with MODIFY access to sales schema',
    ],
    color: '#3b82f6',
  },
  {
    icon: <HistoryIcon sx={{ fontSize: 32 }} />,
    title: 'Audit Logs',
    description: 'Review data access events, modifications, and compliance trails.',
    examples: [
      'Show recent audit logs for sales.transactions',
      'List all write operations in the last 24 hours',
      'Who accessed customer data this week?',
    ],
    color: '#8b5cf6',
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 32 }} />,
    title: 'Data Classification',
    description: 'Identify PII, check compliance tags (GDPR, HIPAA), and sensitivity levels.',
    examples: [
      'Show PII columns in customer_insights.customers',
      'List all GDPR-tagged tables',
      'What is the classification of satisfaction_surveys?',
    ],
    color: '#f59e0b',
  },
  {
    icon: <AssessmentIcon sx={{ fontSize: 32 }} />,
    title: 'Data Quality',
    description: 'Monitor completeness, freshness, validity, and consistency metrics.',
    examples: [
      'Data quality score for sales.transactions',
      'Show validation rules for customer data',
      'Check freshness of reporting tables',
    ],
    color: '#ec4899',
  },
  {
    icon: <LabelIcon sx={{ fontSize: 32 }} />,
    title: 'Governance Tags',
    description: 'Browse and search security, compliance, quality, and business tags.',
    examples: [
      'List all governance tags in toyota_production',
      'Show tables tagged as business_critical',
      'What compliance tags are available?',
    ],
    color: '#06b6d4',
  },
];

export default function GovernancePage() {
  const navigate = useNavigate();
  const [selectedExample, setSelectedExample] = useState<string | null>(null);

  const handleExampleClick = (example: string) => {
    setSelectedExample(example);
    // Navigate to chat with the example question
    setTimeout(() => {
      navigate('/chat', { state: { question: example } });
    }, 100);
  };

  return (
    <Box sx={{ height: '100%', overflow: 'auto', display: 'flex', flexDirection: 'column', pt: 3, px: 3, pb: 3 }}>
      {/* Header */}
      <Box sx={{ maxWidth: 1200, mx: 'auto', mb: 3, flex: '0 0 auto', width: '100%' }}>
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" sx={{ mb: 2 }}>
          <SecurityIcon sx={{ fontSize: 40, color: 'primary.main' }} />
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Data Catalog Governance
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5, lineHeight: 1.6 }}>
              Multi-catalog governance for Unity Catalog, AWS Glue, and Horizon
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 3 }}>
          <Chip label="Data Lineage" size="medium" variant="outlined" />
          <Chip label="Access Control" size="medium" variant="outlined" />
          <Chip label="Audit Logs" size="medium" variant="outlined" />
          <Chip label="Classification" size="medium" variant="outlined" />
          <Chip label="Quality Metrics" size="medium" variant="outlined" />
        </Stack>

        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <Button
            variant="contained"
            size="medium"
            startIcon={<ChatIcon />}
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/chat')}
            sx={{ py: 1, px: 3 }}
          >
            Try Governance Features
          </Button>
        </Box>

        <Divider sx={{ mb: 3 }} />
      </Box>

      {/* Features Grid */}
      <Box sx={{ maxWidth: 1200, mx: 'auto', flex: '0 0 auto', width: '100%' }}>
        <Grid container spacing={2.5}>
          {governanceFeatures.map((feature) => (
            <Grid item xs={12} md={6} key={feature.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.2s',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
                    borderColor: 'primary.main',
                    transform: 'translateY(-2px)',
                    boxShadow: 2,
                  },
                }}
              >
                {/* Feature Header */}
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                  <Box
                    sx={{
                      color: feature.color,
                      p: 1.5,
                      borderRadius: 1.5,
                      bgcolor: alpha(feature.color, 0.1),
                      display: 'flex',
                      '& svg': { fontSize: 28 },
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                  </Box>
                </Stack>

                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, lineHeight: 1.5 }}>
                  {feature.description}
                </Typography>

                <Divider sx={{ my: 1.5 }} />

                {/* Example Questions */}
                <Typography variant="caption" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
                  TRY THESE QUESTIONS:
                </Typography>
                <Stack spacing={1}>
                  {feature.examples.map((example, idx) => (
                    <Chip
                      key={idx}
                      label={example}
                      variant="outlined"
                      size="medium"
                      onClick={() => handleExampleClick(example)}
                      sx={{
                        cursor: 'pointer',
                        height: 'auto',
                        py: 0.75,
                        justifyContent: 'flex-start',
                        '& .MuiChip-label': {
                          whiteSpace: 'normal',
                          textAlign: 'left',
                        },
                        '&:hover': {
                          bgcolor: alpha(feature.color, 0.1),
                          borderColor: feature.color,
                        },
                      }}
                    />
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

    </Box>
  );
}
