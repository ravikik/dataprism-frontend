import {
  Box, Typography, Paper, Stack, Alert, Divider, Card, CardContent,
  Chip, alpha, Tabs, Tab,
} from '@mui/material';
import { useState } from 'react';
import ExtensionIcon from '@mui/icons-material/Extension';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import SpeedIcon from '@mui/icons-material/Speed';
import ShareIcon from '@mui/icons-material/Share';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import CloudIcon from '@mui/icons-material/Cloud';
import SettingsIcon from '@mui/icons-material/Settings';

export default function MCPPage() {
  const [tabValue, setTabValue] = useState(0);

  const databricksTools = [
    { name: 'get_schema_context', description: 'Discover catalogs, schemas, tables' },
    { name: 'execute_sql', description: 'Run SQL queries on SQL Warehouse' },
    { name: 'search_tables', description: 'Search tables in a schema' },
    { name: 'get_table_lineage', description: 'Track upstream/downstream dependencies' },
    { name: 'get_table_permissions', description: 'View access grants' },
    { name: 'get_audit_logs', description: 'Compliance audit trails' },
    { name: 'get_data_classification', description: 'PII/sensitivity tags' },
    { name: 'get_data_quality_metrics', description: 'Data quality scores' },
    { name: 'list_governed_tags', description: 'Browse governance tags' },
  ];

  const awsTools = [
    { name: 'describe_aws_resources', description: 'EC2, S3, RDS, Lambda' },
    { name: 'get_aws_health', description: 'CloudWatch alarms' },
    { name: 'get_aws_costs', description: 'Spending analysis' },
  ];

  const directModeBenefits = [
    { icon: <SpeedIcon />, title: 'Faster', description: 'No IPC overhead' },
    { icon: <CheckCircleIcon />, title: 'Simpler', description: 'Easier debugging' },
    { icon: <CodeIcon />, title: 'Direct', description: 'API calls without intermediate servers' },
  ];

  const mcpModeBenefits = [
    { icon: <ShareIcon />, title: 'Reusable', description: 'Use with Claude Desktop' },
    { icon: <IntegrationInstructionsIcon />, title: 'Standard', description: 'MCP protocol compliant' },
    { icon: <ExtensionIcon />, title: 'Portable', description: 'Any MCP client can connect' },
  ];

  return (
    <Box sx={{ height: '100%', overflow: 'auto', pt: 3, px: 3, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
            <ExtensionIcon sx={{ color: 'primary.main', fontSize: 40 }} />
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Model Context Protocol (MCP) Servers
            </Typography>
          </Stack>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
            Standalone MCP servers for Databricks Unity Catalog and AWS infrastructure tools
          </Typography>
        </Box>

        {/* Overview Alert */}
        <Alert severity="info" icon={<CheckCircleIcon />} sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Two Modes Available
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
            DataPrism can run in <strong>Direct Executor mode</strong> (default, faster) or <strong>MCP Server mode</strong> (reusable by Claude Desktop).
            Choose based on your needs—both provide the same functionality!
          </Typography>
        </Alert>

        {/* What is MCP */}
        <Paper elevation={0} sx={{ p: 2.5, mb: 3, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            What is MCP?
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.6 }}>
            The <strong>Model Context Protocol (MCP)</strong> is Anthropic's open standard for connecting AI assistants to data sources and tools.
            It allows tools to be:
          </Typography>
          <Stack spacing={1} sx={{ pl: 2 }}>
            {[
              'Used by multiple clients (DataPrism, Claude Desktop, other MCP apps)',
              'Discovered automatically through standard protocol',
              'Isolated as standalone services',
              'Reused across different projects',
            ].map(item => (
              <Typography key={item} variant="body2" sx={{ color: 'text.secondary' }}>
                • {item}
              </Typography>
            ))}
          </Stack>
        </Paper>

        {/* Available Servers */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Available MCP Servers
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <StorageIcon sx={{ color: 'primary.main' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Databricks MCP Server
              </Typography>
              <Chip label={`${databricksTools.length} tools`} size="small" color="primary" />
            </Stack>
            <Stack spacing={0.75}>
              {databricksTools.map(tool => (
                <Box
                  key={tool.name}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    p: 1,
                    borderRadius: 1,
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '0.8rem',
                      minWidth: 200,
                    }}
                  >
                    {tool.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                    {tool.description}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          <Divider sx={{ my: 2.5 }} />

          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <CloudIcon sx={{ color: 'secondary.main' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                AWS MCP Server
              </Typography>
              <Chip label={`${awsTools.length} tools`} size="small" color="secondary" />
            </Stack>
            <Stack spacing={0.75}>
              {awsTools.map(tool => (
                <Box
                  key={tool.name}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    p: 1,
                    borderRadius: 1,
                    bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.04),
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '0.8rem',
                      minWidth: 200,
                    }}
                  >
                    {tool.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                    {tool.description}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Paper>

        {/* Architecture Comparison */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Architecture: Two Modes
          </Typography>

          <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ mb: 2 }}>
            <Tab label="Direct Executor (Default)" />
            <Tab label="MCP Server Mode" />
          </Tabs>

          {tabValue === 0 && (
            <Box>
              <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                {directModeBenefits.map(benefit => (
                  <Card key={benefit.title} sx={{ flex: 1 }}>
                    <CardContent>
                      <Box sx={{ color: 'success.main', mb: 1 }}>{benefit.icon}</Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {benefit.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                        {benefit.description}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Stack>

              <Alert severity="success" sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  Recommended for most users
                </Typography>
                <Typography variant="body2">
                  Default mode. Tools called directly via API without intermediate servers.
                </Typography>
              </Alert>

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  bgcolor: (theme) => alpha(theme.palette.background.default, 0.5),
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.75rem',
                  whiteSpace: 'pre',
                  overflow: 'auto',
                }}
              >
                {'# .env\nUSE_MCP=false  # Default'}
              </Paper>
            </Box>
          )}

          {tabValue === 1 && (
            <Box>
              <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                {mcpModeBenefits.map(benefit => (
                  <Card key={benefit.title} sx={{ flex: 1 }}>
                    <CardContent>
                      <Box sx={{ color: 'primary.main', mb: 1 }}>{benefit.icon}</Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {benefit.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                        {benefit.description}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Stack>

              <Alert severity="info" sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  For advanced users and Claude Desktop integration
                </Typography>
                <Typography variant="body2">
                  Tools run as standalone MCP servers. Can be used by Claude Desktop and other MCP clients.
                </Typography>
              </Alert>

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  bgcolor: (theme) => alpha(theme.palette.background.default, 0.5),
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.75rem',
                  whiteSpace: 'pre',
                  overflow: 'auto',
                }}
              >
                {'# .env\nUSE_MCP=true\n\n# Restart backend\nnpm run dev'}
              </Paper>
            </Box>
          )}
        </Paper>

        {/* How to Enable MCP Mode */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            How to Enable MCP Mode
          </Typography>

          <Stack spacing={2}>
            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Step 1" size="small" color="primary" />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Edit .env file
                </Typography>
              </Stack>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  bgcolor: (theme) => alpha(theme.palette.background.default, 0.5),
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.75rem',
                }}
              >
                USE_MCP=true
              </Paper>
            </Box>

            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Step 2" size="small" color="primary" />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Restart backend
                </Typography>
              </Stack>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  bgcolor: (theme) => alpha(theme.palette.background.default, 0.5),
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.75rem',
                }}
              >
                npm run dev
              </Paper>
            </Box>

            <Alert severity="success" icon={<CheckCircleIcon />}>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                You'll see this output:
              </Typography>
              <Paper
                elevation={0}
                sx={{
                  p: 1.5,
                  mt: 1,
                  bgcolor: (theme) => alpha(theme.palette.background.default, 0.3),
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.7rem',
                }}
              >
                [DataPrism] MCP mode enabled - will initialize servers on first request<br />
                [DataPrism] Initializing MCP servers...<br />
                [Databricks MCP] Server running on stdio<br />
                [AWS MCP] Server running on stdio<br />
                [DataPrism] MCP servers initialized
              </Paper>
            </Alert>
          </Stack>
        </Paper>

        {/* Claude Desktop Integration */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Claude Desktop Integration
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            You can connect DataPrism's MCP servers directly to Claude Desktop app!
          </Typography>

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Configuration File Location:
          </Typography>
          <Stack spacing={1} sx={{ mb: 2, pl: 2 }}>
            <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' }}>
              <strong>macOS:</strong> ~/Library/Application Support/Claude/claude_desktop_config.json
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' }}>
              <strong>Windows:</strong> %APPDATA%\Claude\claude_desktop_config.json
            </Typography>
          </Stack>

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Configuration:
          </Typography>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              bgcolor: (theme) => alpha(theme.palette.background.default, 0.5),
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '0.7rem',
              whiteSpace: 'pre',
              overflow: 'auto',
              mb: 2,
            }}
          >
            {`{
  "mcpServers": {
    "databricks": {
      "command": "npx",
      "args": ["tsx", "/path/to/DataPrism-Backend/server/mcp/databricks-server.ts"],
      "env": {
        "DATABRICKS_HOST": "https://your-workspace.cloud.databricks.com",
        "DATABRICKS_TOKEN": "dapi-your-token-here",
        "DATABRICKS_WAREHOUSE_ID": "your-warehouse-id"
      }
    },
    "aws": {
      "command": "npx",
      "args": ["tsx", "/path/to/DataPrism-Backend/server/mcp/aws-server.ts"],
      "env": {
        "AWS_ACCESS_KEY_ID": "your-access-key",
        "AWS_SECRET_ACCESS_KEY": "your-secret-key",
        "AWS_REGION": "us-east-1"
      }
    }
  }
}`}
          </Paper>

          <Alert severity="warning">
            <Typography variant="body2">
              <strong>Important:</strong> Replace <code>/path/to/DataPrism-Backend</code> with your actual absolute path,
              and fill in your credentials.
            </Typography>
          </Alert>
        </Paper>

        {/* Example Prompts */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Example Prompts in Claude Desktop
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Once configured, you can use these prompts in Claude Desktop:
          </Typography>

          <Stack spacing={1}>
            {[
              { category: 'Schema', query: 'What catalogs are available in my Databricks workspace?' },
              { category: 'Lineage', query: 'Show me the lineage for toyota_analytics.reporting.sales_summary' },
              { category: 'Governance', query: 'Who has access to the customer_insights.customers table?' },
              { category: 'SQL', query: 'Run this SQL query: SELECT * FROM catalog.schema.table LIMIT 10' },
              { category: 'AWS', query: 'What are my AWS costs for the last 30 days?' },
              { category: 'Quality', query: 'Data quality metrics for sales.transactions' },
            ].map(item => (
              <Box
                key={item.query}
                sx={{
                  display: 'flex',
                  gap: 1.5,
                  p: 1.5,
                  borderRadius: 1,
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
                }}
              >
                <Chip
                  label={item.category}
                  size="small"
                  color="primary"
                  sx={{ fontSize: '0.7rem', minWidth: 80 }}
                />
                <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1 }}>
                  "{item.query}"
                </Typography>
              </Box>
            ))}
          </Stack>
        </Paper>

        {/* Troubleshooting */}
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Troubleshooting
          </Typography>

          <Stack spacing={2}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                MCP servers not starting
              </Typography>
              <Stack spacing={0.5} sx={{ pl: 2 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  • Check that <code>tsx</code> is installed: <code>npm list tsx</code>
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  • Check logs in terminal for error messages
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  • Verify credentials in <code>.env</code> file
                </Typography>
              </Stack>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Claude Desktop can't connect
              </Typography>
              <Stack spacing={0.5} sx={{ pl: 2 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  • Check file paths in config are absolute
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  • Verify credentials in <code>env</code> section
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  • Ensure <code>tsx</code> is globally available or use full path to npx
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  • Check Claude Desktop logs (varies by OS)
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Paper>

        {/* Choose Your Mode */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderLeft: 4,
            borderColor: 'primary.main',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5 }}>
            Choose Your Mode
          </Typography>
          <Stack spacing={1.5}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon sx={{ color: 'success.main' }} />
              <Typography variant="body2">
                <strong>Direct Mode:</strong> Faster, simpler (default)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon sx={{ color: 'primary.main' }} />
              <Typography variant="body2">
                <strong>MCP Mode:</strong> Reusable, standardized (for Claude Desktop)
              </Typography>
            </Box>
          </Stack>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2, fontStyle: 'italic' }}>
            Both modes provide the same functionality—choose based on your needs! 🚀
          </Typography>
        </Paper>

        {/* Links */}
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Learn more: {' '}
            <a
              href="https://modelcontextprotocol.io"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'underline' }}
            >
              MCP Documentation
            </a>
            {' '} | {' '}
            <a
              href="https://github.com/anthropics/anthropic-sdk-typescript"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'underline' }}
            >
              MCP SDK
            </a>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
