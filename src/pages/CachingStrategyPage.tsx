import { Box, Typography, Paper, Stack, Alert, Card, CardContent, Chip, Divider, Tabs, Tab, Grid } from '@mui/material';
import { Storage as StorageIcon, Speed as SpeedIcon, TrendingDown as TrendingDownIcon, Memory as MemoryIcon, Grain as VectorIcon, ArrowForward as ArrowForwardIcon, CheckCircle as CheckCircleIcon, Timeline as TimelineIcon } from '@mui/icons-material';
import { useState } from 'react';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function CachingStrategyPage() {
  const [tabValue, setTabValue] = useState(0);

  return (
    <Box sx={{ height: '100%', overflow: 'auto', pt: 3, px: 3, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <StorageIcon sx={{ fontSize: 48, color: 'warning.main' }} />
          <Box>
            <Typography variant="h4" sx={{ mb: 0.5, fontWeight: 700 }}>
              Multi-Tier Caching Strategy
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Redis + PostgreSQL pgvector for intelligent response caching
          </Typography>
        </Box>
      </Stack>

      {/* Overview Alert */}
      <Alert severity="info" sx={{ mb: 3, '& .MuiAlert-message': { lineHeight: 1.6 } }}>
        A two-layer caching architecture that combines <strong>Redis</strong> for exact-match low-latency caching 
        with <strong>PostgreSQL pgvector</strong> for semantic similarity matching, reducing API calls by up to 80% and 
        improving response times from seconds to milliseconds.
      </Alert>

      {/* Strategy Overview */}
      <Paper elevation={0} sx={{ p: 2.5, mb: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
        <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, fontWeight: 600 }}>
          <TimelineIcon color="warning" sx={{ fontSize: 28 }} />
          Caching Flow
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Stack spacing={2.5}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip label="1" color="warning" size="small" />
              <Typography variant="body1">
                <strong>User Query</strong> → Check Redis for exact match
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pl: 4 }}>
              <ArrowForwardIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                Cache Hit? Return in ~50ms
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip label="2" color="warning" size="small" />
              <Typography variant="body1">
                <strong>Cache Miss</strong> → Check pgvector for semantic similarity (≥0.9)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pl: 4 }}>
              <ArrowForwardIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                Similar query found? Return in ~150ms
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip label="3" color="warning" size="small" />
              <Typography variant="body1">
                <strong>No Match</strong> → Execute tool/API call (2-5s)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip label="4" color="warning" size="small" />
              <Typography variant="body1">
                <strong>Store Result</strong> → Save in both Redis (TTL) and pgvector (embedded)
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>

      {/* Key Benefits */}
      <Typography variant="h6" sx={{ mt: 3, mb: 2, fontWeight: 600 }}>
        Key Benefits
      </Typography>
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', bgcolor: 'success.main', color: 'success.contrastText', opacity: 0.9 }}>
            <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
              <SpeedIcon sx={{ fontSize: 36, mb: 1 }} />
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                50-80% Faster
              </Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                Schema lookups: 2-3s → 50ms
                <br />
                Repeated SQL: 5s → 20ms
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', bgcolor: 'info.main', color: 'info.contrastText', opacity: 0.9 }}>
            <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
              <TrendingDownIcon sx={{ fontSize: 36, mb: 1 }} />
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                90% Cost Reduction
              </Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                Cached responses avoid expensive AI Platform API calls and database queries
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', bgcolor: 'warning.main', color: 'warning.contrastText', opacity: 0.9 }}>
            <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
              <MemoryIcon sx={{ fontSize: 36, mb: 1 }} />
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                Smart Matching
              </Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                Semantic similarity: "revenue by region" matches "sales by area"
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Cache Layers */}
      <Typography variant="h6" sx={{ mt: 3, mb: 2, fontWeight: 600 }}>
        Two-Layer Architecture
      </Typography>
      <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ mb: 2, minHeight: 48, '& .MuiTab-root': { minHeight: 48, py: 1.5 } }}>
        <Tab label="Layer 1: Redis" />
        <Tab label="Layer 2: pgvector" />
      </Tabs>

      <TabPanel value={tabValue} index={0}>
        <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <MemoryIcon color="error" sx={{ fontSize: 32 }} />
            <Typography variant="h6">Redis - Exact Match Cache</Typography>
          </Stack>
          <Divider sx={{ mb: 2 }} />
          
          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
            Purpose
          </Typography>
          <Typography variant="body2" paragraph>
            Ultra-fast exact-match caching for repeated identical queries. Stores serialized responses 
            with TTL-based expiration.
          </Typography>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 2 }}>
            What Gets Cached
          </Typography>
          <Stack spacing={1} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">Schema metadata (key: <code>schema:catalog:schema</code> → TTL: 1hr)</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">SQL query results (key: <code>sql:[hash]</code> → TTL: 30min)</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">Warehouse health checks (key: <code>warehouse:health</code> → TTL: 5min)</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">Tool execution results by parameter hash</Typography>
            </Box>
          </Stack>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 2 }}>
            Configuration Example
          </Typography>
          <Paper elevation={1} sx={{ p: 2, bgcolor: 'grey.900', color: 'grey.100', fontFamily: 'monospace', fontSize: '0.875rem' }}>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
{`# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password
REDIS_TTL=3600  # Default TTL in seconds

# Local Development
docker run -d -p 6379:6379 redis:alpine

# Production
# AWS ElastiCache or Azure Redis Cache`}
            </pre>
          </Paper>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 3 }}>
            Performance Impact
          </Typography>
          <Box sx={{ bgcolor: 'success.dark', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
              ✓ Schema fetches: <strong>2-3s → 50ms</strong> (40-60x faster)
              <br />
              ✓ SQL queries: <strong>3-5s → 20ms</strong> (150-250x faster)
              <br />
              ✓ Repeated tool calls: <strong>4-6s → 30ms</strong> (130-200x faster)
            </Typography>
          </Box>
        </Paper>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <VectorIcon color="secondary" sx={{ fontSize: 32 }} />
            <Typography variant="h6">PostgreSQL pgvector - Semantic Similarity Cache</Typography>
          </Stack>
          <Divider sx={{ mb: 2 }} />
          
          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
            Purpose
          </Typography>
          <Typography variant="body2" paragraph>
            Intelligent semantic matching using vector embeddings. Finds similar queries even when phrased 
            differently (e.g., "show revenue" ≈ "display sales").
          </Typography>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 2 }}>
            What Gets Cached
          </Typography>
          <Stack spacing={1} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">Natural language queries + AI responses</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">Schema context embeddings (similar table structures)</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">SQL query patterns (reusable similar queries)</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
              <Typography variant="body2">Conversation history for contextual responses</Typography>
            </Box>
          </Stack>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 2 }}>
            Similarity Examples
          </Typography>
          <Box sx={{ bgcolor: 'info.dark', p: 2, borderRadius: 1, mb: 2 }}>
            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
              "show me sales data" ≈ "display revenue information" (similarity: 0.92)
              <br />
              "list all tables" ≈ "what tables exist" (similarity: 0.89)
              <br />
              "revenue by region" ≈ "sales by geographic area" (similarity: 0.91)
            </Typography>
          </Box>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 2 }}>
            Configuration Example
          </Typography>
          <Paper elevation={1} sx={{ p: 2, bgcolor: 'grey.900', color: 'grey.100', fontFamily: 'monospace', fontSize: '0.875rem' }}>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
{`# PostgreSQL pgvector Configuration
PGVECTOR_DB_HOST=localhost
PGVECTOR_DB_PORT=5432
PGVECTOR_DB_NAME=dataprism_cache
PGVECTOR_DB_USER=dataprism
PGVECTOR_DB_PASSWORD=your-secure-password
PGVECTOR_SIMILARITY_THRESHOLD=0.90

# Vector Index Specs
# Dimension: 1536 (model embeddings)
# Metric: cosine (using <=> operator)
# Tables: query_cache, schema_cache, conversation_cache`}
            </pre>
          </Paper>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 3 }}>
            Performance Impact
          </Typography>
          <Box sx={{ bgcolor: 'success.dark', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
              ✓ Similar queries: <strong>30-50% cache hit rate</strong>
              <br />
              ✓ Response time: <strong>4-6s → 150ms</strong> (27-40x faster)
              <br />
              ✓ Cost savings: <strong>90% reduction</strong> on AI Platform API calls
            </Typography>
          </Box>
        </Paper>
      </TabPanel>

      {/* Implementation Phases */}
      <Typography variant="subtitle1" sx={{ mt: 2, mb: 1, fontSize: '0.95rem', fontWeight: 600 }}>
        Implementation Plan
      </Typography>
      
      <Stack spacing={1.25} sx={{ mb: 2 }}>
        <Paper elevation={0} sx={{ p: 1.5, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 0.75 }}>
            <Chip label="Phase 1" color="warning" size="small" sx={{ height: 22, fontSize: '0.7rem' }} />
            <Typography variant="subtitle2" sx={{ fontSize: '0.85rem', fontWeight: 600 }}>Redis Basic Caching (1-2 days)</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75, fontSize: '0.78rem' }}>
            <strong>Immediate Impact:</strong> 50-80% latency reduction on repeated queries
          </Typography>
          <Typography variant="body2" component="div" sx={{ fontSize: '0.78rem' }}>
            <strong>Tasks:</strong>
            <ul style={{ marginTop: 8, marginBottom: 0 }}>
              <li>Install Redis client (<code>npm install ioredis</code>)</li>
              <li>Create RedisCache class with get/set/invalidate methods</li>
              <li>Cache <code>get_schema_context</code> results (biggest win)</li>
              <li>Cache <code>execute_databricks_sql</code> results</li>
              <li>Implement parameter-based cache keys with hashing</li>
              <li>Add TTL-based expiration (1hr default, 5min for health checks)</li>
            </ul>
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 1.5, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 0.75 }}>
            <Chip label="Phase 2" color="warning" size="small" sx={{ height: 22, fontSize: '0.7rem' }} />
            <Typography variant="subtitle2" sx={{ fontSize: '0.85rem', fontWeight: 600 }}>pgvector Semantic Cache (2-3 days)</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75, fontSize: '0.78rem' }}>
            <strong>Semantic Matching:</strong> 30-50% cache hit rate on similar queries
          </Typography>
          <Typography variant="body2" component="div" sx={{ fontSize: '0.78rem' }}>
            <strong>Tasks:</strong>
            <ul style={{ marginTop: 8, marginBottom: 0 }}>
              <li>Install pgvector extension in PostgreSQL (<code>CREATE EXTENSION vector;</code>)</li>
              <li>Create VectorCache class with similarity search</li>
              <li>Set up vector tables (dimension: 1536, metric: cosine)</li>
              <li>Implement query embedding using AI platform or dedicated model</li>
              <li>Store query-response pairs with metadata</li>
              <li>Fine-tune similarity threshold (default: 0.90)</li>
            </ul>
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 1.5, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 0.75 }}>
            <Chip label="Phase 3" color="warning" size="small" sx={{ height: 22, fontSize: '0.7rem' }} />
            <Typography variant="subtitle2" sx={{ fontSize: '0.85rem', fontWeight: 600 }}>Intelligent Invalidation (1 day)</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75, fontSize: '0.78rem' }}>
            <strong>Cache Freshness:</strong> Automatic invalidation on data changes
          </Typography>
          <Typography variant="body2" component="div" sx={{ fontSize: '0.78rem' }}>
            <strong>Tasks:</strong>
            <ul style={{ marginTop: 8, marginBottom: 0 }}>
              <li>Implement cache warming on server startup</li>
              <li>Add pattern-based invalidation (e.g., <code>schema:*</code>)</li>
              <li>Create cache monitoring dashboard</li>
              <li>Set up cache hit/miss metrics logging</li>
              <li>Implement background refresh for hot keys</li>
            </ul>
          </Typography>
        </Paper>
      </Stack>

      {/* Expected Performance Improvements */}
      <Typography variant="subtitle1" sx={{ mt: 2, mb: 1, fontSize: '0.95rem', fontWeight: 600 }}>
        Expected Performance Improvements
      </Typography>
      <Paper elevation={0} sx={{ p: 1.5, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
        <Box sx={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '8px', textAlign: 'left' }}>Operation</th>
                <th style={{ padding: '8px', textAlign: 'right' }}>Before</th>
                <th style={{ padding: '8px', textAlign: 'right' }}>Redis Cache</th>
                <th style={{ padding: '8px', textAlign: 'right' }}>pgvector Cache</th>
                <th style={{ padding: '8px', textAlign: 'right' }}>Improvement</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '8px' }}>Schema fetch</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>2-3s</td>
                <td style={{ padding: '8px', textAlign: 'right', color: '#4caf50' }}><strong>50ms</strong></td>
                <td style={{ padding: '8px', textAlign: 'right' }}>100ms</td>
                <td style={{ padding: '8px', textAlign: 'right' }}><Chip label="40-60x" color="success" size="small" sx={{ height: 20, fontSize: '0.7rem' }} /></td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '8px' }}>SQL execution</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>3-5s</td>
                <td style={{ padding: '8px', textAlign: 'right', color: '#4caf50' }}><strong>20ms</strong></td>
                <td style={{ padding: '8px', textAlign: 'right' }}>N/A</td>
                <td style={{ padding: '8px', textAlign: 'right' }}><Chip label="150-250x" color="success" size="small" sx={{ height: 20, fontSize: '0.7rem' }} /></td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '8px' }}>Similar queries</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>4-6s</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>N/A</td>
                <td style={{ padding: '8px', textAlign: 'right', color: '#4caf50' }}><strong>150ms</strong></td>
                <td style={{ padding: '8px', textAlign: 'right' }}><Chip label="27-40x" color="success" size="small" sx={{ height: 20, fontSize: '0.7rem' }} /></td>
              </tr>
              <tr>
                <td style={{ padding: '8px' }}>Repeated chats</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>4-6s</td>
                <td style={{ padding: '8px', textAlign: 'right', color: '#4caf50' }}><strong>30ms</strong></td>
                <td style={{ padding: '8px', textAlign: 'right' }}>120ms</td>
                <td style={{ padding: '8px', textAlign: 'right' }}><Chip label="130-200x" color="success" size="small" sx={{ height: 20, fontSize: '0.7rem' }} /></td>
              </tr>
            </tbody>
          </table>
        </Box>
      </Paper>

      {/* Cost Savings Analysis */}
      <Typography variant="subtitle1" sx={{ mt: 2, mb: 1, fontSize: '0.95rem', fontWeight: 600 }}>
        Cost Savings: DataPrism vs AI/BI Genie
      </Typography>

      <Alert severity="warning" icon={<TrendingDownIcon />} sx={{ mb: 1.5, fontSize: '0.78rem' }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5, fontSize: '0.85rem' }}>
          <strong>Scenario:</strong> Medium-sized team (50 users, 2000 queries/month)
        </Typography>
        <Typography variant="body2" sx={{ fontSize: '0.78rem' }}>
          Cost analysis based on typical usage patterns with 40% query repeats and 30% semantically similar queries.
        </Typography>
      </Alert>

      <Grid container spacing={1.5} sx={{ mb: 2 }}>
        {/* AI/BI Genie Cost */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', bgcolor: 'error.dark', border: 2, borderColor: 'error.main' }}>
            <CardContent sx={{ p: 1.5 }}>
              <Typography variant="overline" sx={{ color: 'error.light', fontSize: '0.7rem' }}>
                Databricks AI/BI Genie
              </Typography>
              <Typography variant="h4" sx={{ color: 'white', fontWeight: 700, mt: 0.5, mb: 0.25 }}>
                $4,200
              </Typography>
              <Typography variant="caption" sx={{ color: 'error.light', fontSize: '0.7rem' }}>
                per month
              </Typography>
              <Divider sx={{ my: 1, borderColor: 'error.main' }} />
              <Stack spacing={0.75}>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontSize: '0.78rem' }}>
                  <span>Serverless SQL (DBUs)</span>
                  <strong>$3,400</strong>
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontSize: '0.78rem' }}>
                  <span>Genie workspace fee</span>
                  <strong>$800</strong>
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'error.light', fontSize: '0.78rem' }}>
                  <span>Cache capability</span>
                  <strong>Limited</strong>
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* DataPrism Without Caching */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', bgcolor: 'warning.dark', border: 2, borderColor: 'warning.main' }}>
            <CardContent sx={{ p: 1.5 }}>
              <Typography variant="overline" sx={{ color: 'warning.light', fontSize: '0.7rem' }}>
                DataPrism (No Cache)
              </Typography>
              <Typography variant="h4" sx={{ color: 'white', fontWeight: 700, mt: 0.5, mb: 0.25 }}>
                $2,100
              </Typography>
              <Typography variant="caption" sx={{ color: 'warning.light', fontSize: '0.7rem' }}>
                per month
              </Typography>
              <Divider sx={{ my: 1, borderColor: 'warning.main' }} />
              <Stack spacing={0.75}>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontSize: '0.78rem' }}>
                  <span>AI Platform API (2M tokens)</span>
                  <strong>$1,500</strong>
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontSize: '0.78rem' }}>
                  <span>Databricks SQL</span>
                  <strong>$600</strong>
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'warning.light', fontSize: '0.78rem' }}>
                  <span>Savings vs Genie</span>
                  <strong>50%</strong>
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* DataPrism With Caching */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', bgcolor: 'success.dark', border: 2, borderColor: 'success.main' }}>
            <CardContent>
              <Typography variant="overline" sx={{ color: 'success.light' }}>
                DataPrism (With Cache)
              </Typography>
              <Typography variant="h3" gutterBottom sx={{ color: 'white', fontWeight: 700, mt: 1 }}>
                $335
              </Typography>
              <Typography variant="caption" sx={{ color: 'success.light' }}>
                per month
              </Typography>
              <Divider sx={{ my: 2, borderColor: 'success.main' }} />
              <Stack spacing={1}>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'white' }}>
                  <span>AI Platform API (200K tokens)</span>
                  <strong>$150</strong>
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'white' }}>
                  <span>Databricks SQL</span>
                  <strong>$60</strong>
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'white' }}>
                  <span>Redis + PostgreSQL</span>
                  <strong>$125</strong>
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', color: 'success.light', fontWeight: 700 }}>
                  <span>Savings vs Genie</span>
                  <strong>92%</strong>
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Detailed Cost Breakdown */}
      <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2 }}>
        Detailed Cost Breakdown (Monthly)
      </Typography>
      <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider', mb: 4 }}>
        <Box sx={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Cost Component</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>AI/BI Genie</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>DataPrism (No Cache)</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>DataPrism (Cache)</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>Compute & Query Processing</td>
                <td style={{ padding: '12px' }}></td>
                <td style={{ padding: '12px' }}></td>
                <td style={{ padding: '12px' }}></td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 12px 12px 24px' }}>Databricks Serverless SQL</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>$3,400</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>$600</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$60</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 12px 12px 24px' }}>AI Model (AI Platform API)</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>$1,500</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$150</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 12px 12px 24px' }}>Genie Workspace License</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>$800</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>Caching Infrastructure</td>
                <td style={{ padding: '12px' }}></td>
                <td style={{ padding: '12px' }}></td>
                <td style={{ padding: '12px' }}></td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 12px 12px 24px' }}>Redis (AWS ElastiCache)</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$100</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 12px 12px 24px' }}>PostgreSQL pgvector (self-hosted)</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$25</td>
              </tr>
              <tr style={{ borderTop: '2px solid rgba(255,255,255,0.1)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                <td style={{ padding: '12px' }}>Total Monthly Cost</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#f44336' }}>$4,200</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#ff9800' }}>$2,100</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$335</td>
              </tr>
              <tr style={{ fontWeight: 'bold' }}>
                <td style={{ padding: '12px' }}>Monthly Savings vs Genie</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#ff9800' }}>$2,100 (50%)</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$3,820 (91%)</td>
              </tr>
              <tr style={{ fontWeight: 'bold' }}>
                <td style={{ padding: '12px' }}>Annual Savings vs Genie</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#ff9800' }}>$25,200</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$45,840</td>
              </tr>
            </tbody>
          </table>
        </Box>
      </Paper>

      {/* ROI Analysis */}
      <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2 }}>
        Return on Investment (ROI)
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Implementation Cost
            </Typography>
            <Stack spacing={1}>
              <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Redis setup (AWS ElastiCache)</span>
                <strong>$0 (managed)</strong>
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>PostgreSQL pgvector setup</span>
                <strong>$0 (self-hosted)</strong>
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Development effort (Phase 1-3)</span>
                <strong>~40 hours</strong>
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Estimated dev cost (@$100/hr)</span>
                <strong>$4,000</strong>
              </Typography>
              <Divider sx={{ my: 1 }} />
              <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: 'warning.main' }}>
                <span>Total Implementation</span>
                <strong>$4,000</strong>
              </Typography>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, bgcolor: 'success.dark', border: 1, borderColor: 'success.main' }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ color: 'white' }}>
              Payback Period
            </Typography>
            <Typography variant="h2" sx={{ color: 'success.light', fontWeight: 700, my: 2 }}>
              1.0
            </Typography>
            <Typography variant="h6" sx={{ color: 'success.light', mb: 2 }}>
              months to break even
            </Typography>
            <Divider sx={{ my: 2, borderColor: 'success.main' }} />
            <Stack spacing={1}>
              <Typography variant="body2" sx={{ color: 'white' }}>
                <CheckCircleIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                $3,865/month savings vs Genie
              </Typography>
              <Typography variant="body2" sx={{ color: 'white' }}>
                <CheckCircleIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                $1,765/month savings vs no-cache DataPrism
              </Typography>
              <Typography variant="body2" sx={{ color: 'white' }}>
                <CheckCircleIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                $46,380 saved in Year 1
              </Typography>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Scaling Cost Benefits */}
      <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2 }}>
        Cost Scaling at Different Team Sizes
      </Typography>
      <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider', mb: 4 }}>
        <Box sx={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Team Size</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Queries/Month</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Genie Cost</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>DataPrism + Cache</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Monthly Savings</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Annual Savings</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px' }}>10 users</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>400</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>$850</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$195</td>
                <td style={{ padding: '12px', textAlign: 'right' }}><Chip label="$655" color="success" size="small" /></td>
                <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold' }}>$7,860</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(76, 175, 80, 0.05)' }}>
                <td style={{ padding: '12px' }}><strong>50 users</strong></td>
                <td style={{ padding: '12px', textAlign: 'right' }}><strong>2,000</strong></td>
                <td style={{ padding: '12px', textAlign: 'right' }}><strong>$4,200</strong></td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}><strong>$335</strong></td>
                <td style={{ padding: '12px', textAlign: 'right' }}><Chip label="$3,865" color="success" size="small" /></td>
                <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold' }}><strong>$46,380</strong></td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px' }}>100 users</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>4,000</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>$8,400</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$545</td>
                <td style={{ padding: '12px', textAlign: 'right' }}><Chip label="$7,855" color="success" size="small" /></td>
                <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold' }}>$94,260</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px' }}>200 users</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>8,000</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>$16,800</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#4caf50' }}>$965</td>
                <td style={{ padding: '12px', textAlign: 'right' }}><Chip label="$15,835" color="success" size="small" /></td>
                <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold' }}>$190,020</td>
              </tr>
            </tbody>
          </table>
        </Box>
        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="body2">
            <strong>Note:</strong> Costs scale linearly for Genie due to DBU consumption, while DataPrism with caching shows 
            sub-linear scaling thanks to shared cache benefits across users.
          </Typography>
        </Alert>
      </Paper>

      {/* Key Cost Drivers */}
      <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2 }}>
        Why DataPrism is More Cost-Effective
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider', height: '100%' }}>
            <Typography variant="subtitle2" fontWeight="bold" color="error" gutterBottom>
              AI/BI Genie Cost Drivers
            </Typography>
            <Stack spacing={1.5} sx={{ mt: 2 }}>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom>
                  1. Serverless SQL Premium
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Charges $0.85/DBU regardless of query result cache status. Every query execution incurs full DBU costs.
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom>
                  2. Workspace License Fee
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Fixed $800/month per workspace fee for Genie capabilities, even with low usage.
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom>
                  3. Limited Caching
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Result caching only works for identical queries within 1-hour TTL. No semantic similarity matching.
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom>
                  4. Bundled AI Model
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Cannot optimize model selection or use cheaper alternatives. Tied to Databricks' AI infrastructure.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, bgcolor: 'success.dark', border: 1, borderColor: 'success.main', height: '100%' }}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ color: 'success.light' }} gutterBottom>
              DataPrism Cost Advantages
            </Typography>
            <Stack spacing={1.5} sx={{ mt: 2 }}>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom sx={{ color: 'white' }}>
                  1. Intelligent Caching
                </Typography>
                <Typography variant="body2" sx={{ color: 'success.light' }}>
                  Redis + pgvector eliminate 80-90% of repeated API calls, including semantically similar queries.
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom sx={{ color: 'white' }}>
                  2. Pay-Per-Use Model
                </Typography>
                <Typography variant="body2" sx={{ color: 'success.light' }}>
                  AI Platform API charges only for tokens used. Cache hits cost near-zero (&lt;$0.001/query).
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom sx={{ color: 'white' }}>
                  3. Optimized SQL Execution
                </Typography>
                <Typography variant="body2" sx={{ color: 'success.light' }}>
                  SQL only runs when needed. Cached results avoid warehouse compute entirely (90% reduction).
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold" gutterBottom sx={{ color: 'white' }}>
                  4. Fixed Infrastructure Cost
                </Typography>
                <Typography variant="body2" sx={{ color: 'success.light' }}>
                  Redis + PostgreSQL: $125/month regardless of team size. Shared cache benefits all users.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Architecture Files */}
      <Typography variant="h5" gutterBottom sx={{ mt: 4, mb: 2 }}>
        New Architecture Components
      </Typography>
      <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
        <Typography variant="body2" component="div" sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
{`server/
  cache/
    redis-client.ts          # Redis connection & operations
    pgvector-client.ts       # PostgreSQL pgvector store
    cache-manager.ts         # Unified caching layer
    strategies/
      schema-cache.ts        # Schema-specific caching
      query-cache.ts         # SQL query caching
      conversation-cache.ts  # Chat history caching
  
  routes/
    chat.ts                  # Updated with cache integration`}
          </pre>
        </Typography>
      </Paper>

      {/* Summary */}
      <Alert severity="success" sx={{ mt: 4 }}>
        <Typography variant="subtitle2" gutterBottom>
          <strong>Total Expected Impact</strong>
        </Typography>
        <Typography variant="body2">
          • <strong>80% faster</strong> response times for repeated queries
          <br />
          • <strong>90% cost reduction</strong> on API calls
          <br />
          • <strong>30-50% cache hit rate</strong> on semantically similar queries
          <br />
          • <strong>Better UX</strong> with near-instant responses for common operations
        </Typography>
      </Alert>
      </Box>
    </Box>
  );
}
