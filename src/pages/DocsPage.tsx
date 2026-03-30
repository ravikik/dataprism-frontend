import {
  Box, Typography, Paper, Divider, Chip, Stack, alpha,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ChatIcon from '@mui/icons-material/Chat';
import StorageIcon from '@mui/icons-material/Storage';
import CloudIcon from '@mui/icons-material/Cloud';
import SecurityIcon from '@mui/icons-material/Security';
import SettingsIcon from '@mui/icons-material/Settings';
import CodeIcon from '@mui/icons-material/Code';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <Paper elevation={0} sx={{ p: 2.5, mb: 3, border: '1px solid', borderColor: 'divider' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        <Box sx={{ color: 'primary.main', '& svg': { fontSize: 28 } }}>{icon}</Box>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
      </Box>
      {children}
    </Paper>
  );
}

export default function DocsPage() {
  return (
    <Box sx={{ height: '100%', overflow: 'auto', pt: 3, px: 3, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Documentation
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Everything you need to know about using DataPrism AI.
          </Typography>
        </Box>

        <Section icon={<AutoAwesomeIcon />} title="Getting Started">
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.6 }}>
            DataPrism AI is an intelligent data assistant that lets you query your data using natural language.
            It supports three operational tiers based on your configuration:
          </Typography>
          <Stack spacing={1.5} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Chip label="Tier 1" size="medium" color="success" sx={{ width: 60 }} />
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                <strong>Full Mode</strong> — AI Platform + Databricks + AWS (all features enabled)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Chip label="Tier 2" size="medium" color="primary" sx={{ width: 60 }} />
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                <strong>AI Mode</strong> — AI Platform only (uses mock data for queries)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Chip label="Tier 3" size="medium" color="warning" sx={{ width: 60 }} />
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                <strong>Demo Mode</strong> — No OAuth configured (mock NLP engine with sample data)
              </Typography>
            </Box>
          </Stack>
        </Section>

        <Section icon={<ChatIcon />} title="Chat Interface">
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            The chat interface is where you interact with DataPrism AI. You can:
          </Typography>
          <Stack spacing={1} sx={{ pl: 2 }}>
            {[
              'Ask questions in natural language about your data',
              'View generated SQL queries with syntax highlighting',
              'Execute SQL queries directly against Databricks',
              'View results as tables or interactive charts',
              'Maintain conversation history for follow-up questions',
              'Start new conversations or revisit previous ones',
            ].map(item => (
              <Typography key={item} variant="body2" sx={{ color: 'text.secondary' }}>
                • {item}
              </Typography>
            ))}
          </Stack>
        </Section>

        <Section icon={<SettingsIcon />} title="Configuration">
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Open Settings from the chat page to configure your credentials:
          </Typography>

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            AI Platform (OAuth Client Credentials)
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Configure the AI platform OAuth credentials in the server <code>.env</code> file
            (<code>AI_PLATFORM_CLIENT_ID</code>, <code>AI_PLATFORM_CLIENT_SECRET</code>, <code>AI_PLATFORM_TOKEN_URL</code>).
            Without these, DataPrism runs in Demo mode with a mock NLP engine.
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Databricks
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Connect to your Databricks workspace by providing the workspace URL, a personal access token,
            and your SQL Warehouse ID. This enables live SQL execution against your data.
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            AWS
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Provide your AWS access key, secret key, and region to query infrastructure resources like
            EC2 instances, S3 buckets, and cost information.
          </Typography>
        </Section>

        <Section icon={<SecurityIcon />} title="Unity Catalog Governance">
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            DataPrism AI includes comprehensive Unity Catalog governance features for enterprise data management:
          </Typography>

          <Stack spacing={2}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                📊 Data Lineage
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                Track upstream sources and downstream consumers. Example: "Show lineage for sales_summary table"
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                🔐 Access Permissions
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                View user and group permissions for any object. Example: "Who has access to customer_insights.customers?"
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                📝 Audit Logs
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                Review data access events and modifications. Example: "Show audit logs for sales schema"
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                🏷️ Data Classification
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                Check PII tags, compliance labels (GDPR, HIPAA), and sensitivity levels. Example: "List PII-tagged tables"
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                ✅ Data Quality
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                Monitor completeness, freshness, validity, and consistency. Example: "Data quality metrics for transactions"
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                🔖 Governance Tags
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                Browse security, compliance, quality, and business tags. Example: "List all compliance tags"
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Visit the <strong>Governance</strong> page to explore these features with interactive examples.
          </Typography>
        </Section>

        <Section icon={<CodeIcon />} title="Example Queries">
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Here are some example questions you can ask:
          </Typography>
          <Stack spacing={1}>
            {[
              { category: 'Analytics', query: '"What are the top dealers by performance this quarter?"' },
              { category: 'Analytics', query: '"Show me the monthly sales trend for the last year"' },
              { category: 'SQL', query: '"Write a query to find all customers with more than 5 reviews"' },
              { category: 'Governance', query: '"Show lineage for toyota_analytics.reporting.sales_summary"' },
              { category: 'Governance', query: '"Who has access to customer_insights.customers?"' },
              { category: 'Governance', query: '"Data quality metrics for sales.transactions"' },
              { category: 'Infrastructure', query: '"What EC2 instances are running in us-east-1?"' },
              { category: 'General', query: '"Explain the difference between a data lake and a data warehouse"' },
            ].map(item => (
              <Box key={item.query} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip
                  label={item.category}
                  size="small"
                  variant="outlined"
                  sx={{ fontSize: '0.65rem', width: 90 }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '0.8rem',
                  }}
                >
                  {item.query}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Section>

        <Section icon={<TipsAndUpdatesIcon />} title="Tips & Best Practices">
          <Stack spacing={1.5}>
            {[
              'Be specific in your questions for more accurate SQL generation.',
              'Use follow-up questions to refine your queries within the same conversation.',
              'Switch between table and chart views to explore your data visually.',
              'Review generated SQL before executing to ensure it matches your intent.',
              'Start a new conversation when switching to a completely different topic.',
            ].map((tip, i) => (
              <Box
                key={i}
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: 'primary.main', fontWeight: 700, minWidth: 20 }}
                >
                  {i + 1}.
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {tip}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Section>
      </Box>
    </Box>
  );
}
