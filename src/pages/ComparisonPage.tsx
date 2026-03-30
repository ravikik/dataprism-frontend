import {
  Box, Typography, Paper, Chip, Stack, alpha, Grid, Card, CardContent, Divider,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import StarIcon from '@mui/icons-material/Star';
import SecurityIcon from '@mui/icons-material/Security';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AssessmentIcon from '@mui/icons-material/Assessment';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import CloudIcon from '@mui/icons-material/Cloud';

type Support = 'full' | 'partial' | 'none';

function SupportIcon({ level }: { level: Support }) {
  if (level === 'full') return <CheckCircleIcon sx={{ fontSize: 18, color: 'success.main' }} />;
  if (level === 'partial') return <RemoveCircleOutlineIcon sx={{ fontSize: 18, color: 'warning.main' }} />;
  return <CancelIcon sx={{ fontSize: 18, color: 'text.disabled' }} />;
}

const comparisonData: { category: string; feature: string; dataPrism: Support; genie: Support; highlight?: boolean }[] = [
  // Authentication & Access Control
  { category: '🔐 Authentication', feature: 'OAuth 2.0 with Databricks', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '🔐 Authentication', feature: 'Automatic token refresh', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '🔐 Authentication', feature: 'PAT fallback for flexibility', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '🔐 Authentication', feature: 'Azure AD/Okta SSO integration', dataPrism: 'full', genie: 'partial' },
  { category: '🔐 Authentication', feature: 'Per-user audit trail', dataPrism: 'full', genie: 'partial', highlight: true },
  { category: '🔐 Authentication', feature: 'Session management', dataPrism: 'full', genie: 'full' },

  // Unity Catalog Governance (NEW!)
  { category: '🏛️ Governance', feature: 'Data lineage tracking', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '🏛️ Governance', feature: 'Permission management & visibility', dataPrism: 'full', genie: 'partial', highlight: true },
  { category: '🏛️ Governance', feature: 'Comprehensive audit logs', dataPrism: 'full', genie: 'partial', highlight: true },
  { category: '🏛️ Governance', feature: 'Data classification (PII/GDPR/HIPAA)', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '🏛️ Governance', feature: 'Data quality metrics', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '🏛️ Governance', feature: 'Governance tags management', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '🏛️ Governance', feature: 'Unity Catalog integration', dataPrism: 'full', genie: 'full' },

  // Architecture
  { category: '🏗️ Architecture', feature: 'Open-source / self-hosted', dataPrism: 'full', genie: 'none' },
  { category: '🏗️ Architecture', feature: 'Works outside Databricks', dataPrism: 'full', genie: 'none' },
  { category: '🏗️ Architecture', feature: 'Pluggable AI backend (custom model via OAuth)', dataPrism: 'full', genie: 'none' },
  { category: '🏗️ Architecture', feature: 'Native Databricks integration', dataPrism: 'full', genie: 'full' },
  { category: '🏗️ Architecture', feature: 'Extensible tool architecture', dataPrism: 'full', genie: 'none' },

  // Data Sources
  { category: '💾 Data Sources', feature: 'Databricks SQL Warehouse', dataPrism: 'full', genie: 'full' },
  { category: '💾 Data Sources', feature: 'AWS infrastructure queries', dataPrism: 'full', genie: 'none' },
  { category: '💾 Data Sources', feature: 'Multi-cloud support', dataPrism: 'full', genie: 'none' },
  { category: '💾 Data Sources', feature: 'Auto-discovers tables & schemas', dataPrism: 'partial', genie: 'full' },

  // AI & NLP
  { category: '🤖 AI & NLP', feature: 'Natural language to SQL', dataPrism: 'full', genie: 'full' },
  { category: '🤖 AI & NLP', feature: 'Conversational follow-ups', dataPrism: 'full', genie: 'full' },
  { category: '🤖 AI & NLP', feature: 'Custom AI model with OAuth', dataPrism: 'full', genie: 'none' },
  { category: '🤖 AI & NLP', feature: 'Custom AI model selection', dataPrism: 'full', genie: 'none' },
  { category: '🤖 AI & NLP', feature: 'Works without API keys (demo mode)', dataPrism: 'full', genie: 'none' },
  { category: '🤖 AI & NLP', feature: 'Streaming responses', dataPrism: 'full', genie: 'partial' },

  // Cost & Pricing
  { category: '💰 Pricing', feature: 'Open source (free)', dataPrism: 'full', genie: 'none', highlight: true },
  { category: '💰 Pricing', feature: 'Self-hosted (your infrastructure)', dataPrism: 'full', genie: 'none' },
  { category: '💰 Pricing', feature: 'Pay per AI usage only', dataPrism: 'full', genie: 'none' },
  { category: '💰 Pricing', feature: 'Included in Databricks Enterprise', dataPrism: 'none', genie: 'full' },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        {title}
      </Typography>
      {children}
    </Paper>
  );
}

export default function ComparisonPage() {
  const categories = [...new Set(comparisonData.map(d => d.category))];

  return (
    <Box sx={{ height: '100%', overflow: 'auto', pt: 3, px: 3, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
            <CompareArrowsIcon sx={{ color: 'primary.main', fontSize: 40 }} />
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              DataPrism AI vs Databricks AI/BI Genie
            </Typography>
          </Stack>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
            Understand the key differences between DataPrism AI and Databricks AI/BI Genie
            to choose the right tool for your needs.
          </Typography>
        </Box>

        {/* Overview */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mb: 4 }}>
          <Paper
            elevation={0}
            sx={{
              flex: 1,
              p: 3,
              borderLeft: 3,
              borderColor: 'primary.main',
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <AutoAwesomeIcon sx={{ color: 'primary.main', fontSize: 22 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                DataPrism AI
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>
              An open-source, governance-first AI data platform with advanced Unity Catalog integration.
              Features OAuth 2.0 authentication, comprehensive data lineage, audit logging, PII classification,
              and data quality monitoring—all built for enterprise compliance and multi-cloud flexibility.
            </Typography>
            <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
              <Chip label="Open Source" size="small" color="success" />
              <Chip label="Multi-Cloud" size="small" color="primary" />
              <Chip label="OAuth 2.0" size="small" color="primary" />
              <Chip label="Full Governance" size="small" color="success" />
            </Stack>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              flex: 1,
              p: 3,
              borderLeft: 3,
              borderColor: 'secondary.main',
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                Databricks AI/BI Genie
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>
              A native Databricks feature for natural language querying within the workspace. Provides simple,
              business-focused analytics with basic Unity Catalog integration. Ideal for teams fully committed
              to Databricks who want zero-setup simplicity over advanced governance capabilities.
            </Typography>
            <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
              <Chip label="Databricks Native" size="small" />
              <Chip label="Zero Setup" size="small" />
              <Chip label="Business Focus" size="small" />
            </Stack>
          </Paper>
        </Stack>

        {/* Key Differentiators */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 3,
            bgcolor: (theme) => alpha(theme.palette.success.main, 0.05),
            borderLeft: 3,
            borderColor: 'success.main',
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
            <StarIcon sx={{ color: 'success.main', fontSize: 24 }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              DataPrism's Unique Advantages
            </Typography>
          </Stack>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <AccountTreeIcon sx={{ color: 'success.main', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Complete Data Lineage
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary', pl: 3 }}>
                  Track upstream sources and downstream consumers—Genie has no lineage capabilities
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <SecurityIcon sx={{ color: 'success.main', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    OAuth 2.0 Authentication
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary', pl: 3 }}>
                  Enterprise SSO with automatic token refresh and Azure AD integration
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <VerifiedUserIcon sx={{ color: 'success.main', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    PII/GDPR Classification
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary', pl: 3 }}>
                  Automatic detection of sensitive data with compliance labels—unavailable in Genie
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <AssessmentIcon sx={{ color: 'success.main', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Data Quality Monitoring
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary', pl: 3 }}>
                  Real-time completeness, freshness, validity metrics—not available in Genie
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <SaveAltIcon sx={{ color: 'success.main', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    96% Cost Savings
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary', pl: 3 }}>
                  $333/month vs $8,333/month typical enterprise deployment cost
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <CloudIcon sx={{ color: 'success.main', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Multi-Cloud Support
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary', pl: 3 }}>
                  Works with AWS, Databricks, and more—Genie is Databricks-only
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Feature Comparison Table */}
        <Section title="Feature Comparison">
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, width: '45%' }}>Feature</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600, width: '27.5%' }}>
                    <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                      <AutoAwesomeIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                      <span>DataPrism AI</span>
                    </Stack>
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600, width: '27.5%' }}>
                    Genie
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categories.map(category => {
                  const items = comparisonData.filter(d => d.category === category);
                  return items.map((row, i) => (
                    <TableRow
                      key={row.feature}
                      sx={{
                        '&:last-child td, &:last-child th': { border: 0 },
                        bgcolor: row.highlight ? (theme) => alpha(theme.palette.success.main, 0.05) : 'transparent',
                      }}
                    >
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          {i === 0 && (
                            <Chip
                              label={category}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: '0.6rem', height: 20, minWidth: 100 }}
                            />
                          )}
                          {i !== 0 && <Box sx={{ minWidth: 100 }} />}
                          <Typography variant="body2" sx={{ fontWeight: row.highlight ? 600 : 400 }}>
                            {row.feature}
                            {row.highlight && ' ⭐'}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="center">
                        <SupportIcon level={row.dataPrism} />
                      </TableCell>
                      <TableCell align="center">
                        <SupportIcon level={row.genie} />
                      </TableCell>
                    </TableRow>
                  ));
                })}
              </TableBody>
            </Table>
          </TableContainer>

          <Stack direction="row" spacing={3} sx={{ mt: 2, justifyContent: 'center' }}>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <CheckCircleIcon sx={{ fontSize: 14, color: 'success.main' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>Full support</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <RemoveCircleOutlineIcon sx={{ fontSize: 14, color: 'warning.main' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>Partial support</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <CancelIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>Not supported</Typography>
            </Stack>
          </Stack>
        </Section>

        {/* When to Choose */}
        <Section title="When to Choose Each">
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: 'primary.main' }}>
            ✅ Choose DataPrism AI when you need:
          </Typography>
          <Stack spacing={0.75} sx={{ pl: 2, mb: 3 }}>
            {[
              'Governance is critical — Need data lineage, comprehensive audit trails, and data classification',
              'Compliance requirements — GDPR, HIPAA, SOX, CCPA reporting and PII tracking',
              'Data quality matters — Proactive monitoring of completeness, freshness, validity',
              'Multi-cloud environment — Query Databricks + AWS + other platforms together',
              'Cost-conscious — Need enterprise features at 96% lower cost than Genie',
              'OAuth 2.0 authentication — Enterprise SSO with Azure AD/Okta integration',
              'Customization needed — Modify UI, features, or integrate with your existing tools',
              'Open source preferred — Full control over your stack with no vendor lock-in',
            ].map(item => (
              <Typography key={item} variant="body2" sx={{ color: 'text.secondary' }}>
                • {item}
              </Typography>
            ))}
          </Stack>

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: 'secondary.main' }}>
            ⚠️ Choose Databricks AI/BI Genie when you need:
          </Typography>
          <Stack spacing={0.75} sx={{ pl: 2 }}>
            {[
              'All-Databricks shop — Only use Databricks, no other clouds or data platforms',
              'Zero maintenance — Want fully managed solution with no self-hosting',
              'Simple BI questions — Basic analytics for business users without governance needs',
              'Already paying for Databricks Enterprise — Genie is included in your license',
              'Governance not required — No compliance mandates, lineage, or audit needs',
              'Tight Databricks integration — Need native UI experience within workspace',
            ].map(item => (
              <Typography key={item} variant="body2" sx={{ color: 'text.secondary' }}>
                • {item}
              </Typography>
            ))}
          </Stack>
        </Section>

        {/* Summary */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 2.5,
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Bottom Line
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            DataPrism isn't just a Genie alternative—it's a <strong>governance-first data platform</strong> that provides
            capabilities Genie fundamentally cannot offer. With complete data lineage tracking, OAuth 2.0 authentication,
            PII/GDPR classification, comprehensive audit logs, and real-time data quality monitoring, DataPrism is built
            for enterprises that need compliance, security, and governance.
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>For teams needing governance:</strong> DataPrism is the only choice (Genie lacks these features entirely).{' '}
            <strong>For simple BI:</strong> Both work well, but DataPrism costs 96% less.{' '}
            <strong>For future-proofing:</strong> DataPrism's open architecture and governance capabilities make it
            the strategic choice for growing data teams.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
