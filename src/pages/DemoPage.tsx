import {
  Box, Typography, Paper, Alert, Grid, Card, CardContent, Chip, Stack, Divider, alpha,
} from '@mui/material';
import PresentToAllIcon from '@mui/icons-material/PresentToAll';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SecurityIcon from '@mui/icons-material/Security';
import TimelineIcon from '@mui/icons-material/Timeline';
import CloudIcon from '@mui/icons-material/Cloud';
import BarChartIcon from '@mui/icons-material/BarChart';
import CachedIcon from '@mui/icons-material/Cached';

export default function DemoPage() {
  return (
    <Box sx={{ height: '100%', overflow: 'auto', pt: 3, px: 3, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        {/* Header */}
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <PresentToAllIcon sx={{ fontSize: 48, color: 'primary.main' }} />
          <Box>
            <Typography variant="h4" sx={{ mb: 0.5, fontWeight: 700 }}>
              Leadership Demo Plan
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              Comprehensive guide for demonstrating DataPrism AI capabilities
            </Typography>
          </Box>
        </Stack>

        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
            Recommended Demo Duration: 30-45 minutes
          </Typography>
          <Typography variant="body2">
            This comprehensive plan covers all key features and use cases. Adjust timing based on audience questions and interest areas.
          </Typography>
        </Alert>

        <Stack spacing={2.5} sx={{ mb: 3 }}>
          {/* Demo Phase 1 */}
          <Card sx={{ bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Chip label="Phase 1" color="primary" size="medium" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Platform Overview & Value Proposition (5 mins)
                </Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
                <strong>Goal:</strong> Establish context and business value
              </Typography>
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                  <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main', mt: 0.2 }} />
                  <Typography variant="body2" sx={{ fontSize: '0.78rem' }}>
                    <strong>Introduce DataPrism AI:</strong> Natural language interface for data analytics (vs traditional BI tools)
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                  <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main', mt: 0.2 }} />
                  <Typography variant="body2" sx={{ fontSize: '0.78rem' }}>
                    <strong>Cost Advantage:</strong> 92% cost savings vs Databricks AI/BI Genie ($335/month vs $4,200/month for 50 users)
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                  <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main', mt: 0.2 }} />
                  <Typography variant="body2" sx={{ fontSize: '0.78rem' }}>
                    <strong>Key Differentiators:</strong> Multi-catalog support (Unity, Glue, Horizon), self-hosted caching, enterprise governance
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Demo Phase 2 */}
          <Card sx={{ bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Phase 2" color="primary" size="small" sx={{ fontSize: '0.7rem' }} />
                <Typography variant="subtitle2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  Core Analytics Capabilities (10 mins)
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, fontSize: '0.78rem' }}>
                <strong>Goal:</strong> Demonstrate AI-powered natural language to SQL conversion
              </Typography>
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.8rem' }}>
                    Demo Scenario 1: Business Analytics Query
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary', mb: 0.5 }}>
                    Ask: "What are the top 10 dealers by sales performance this quarter?"
                  </Typography>
                  <Typography variant="caption" sx={{ fontSize: '0.72rem', fontStyle: 'italic' }}>
                    💡 Highlight: SQL generation, query execution, table visualization
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.8rem' }}>
                    Demo Scenario 2: Trend Analysis with Visualization
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary', mb: 0.5 }}>
                    Ask: "Show me monthly sales trends for the last 12 months"
                  </Typography>
                  <Typography variant="caption" sx={{ fontSize: '0.72rem', fontStyle: 'italic' }}>
                    💡 Highlight: Auto-generated chart visualization, switch between table/chart views
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.8rem' }}>
                    Demo Scenario 3: Follow-up Context Awareness
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary', mb: 0.5 }}>
                    Follow-up: "Now filter only for Toyota brand" (demonstrates conversation memory)
                  </Typography>
                  <Typography variant="caption" sx={{ fontSize: '0.72rem', fontStyle: 'italic' }}>
                    💡 Highlight: Conversational AI maintains context across queries
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Demo Phase 3 */}
          <Card sx={{ bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Phase 3" color="primary" size="small" sx={{ fontSize: '0.7rem' }} />
                <Typography variant="subtitle2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  Enterprise Governance Features (10 mins)
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, fontSize: '0.78rem' }}>
                <strong>Goal:</strong> Showcase data governance, compliance, and security capabilities
              </Typography>
              <Grid container spacing={1.5}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 1.5, bgcolor: (theme) => alpha(theme.palette.info.main, 0.05), borderRadius: 1 }}>
                    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 0.75 }}>
                      <AccountTreeIcon sx={{ fontSize: 18, color: 'info.main' }} />
                      <Typography variant="subtitle2" sx={{ fontSize: '0.8rem' }}>Data Lineage</Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                      "Show lineage for sales_summary table" - Visualize upstream/downstream dependencies
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 1.5, bgcolor: (theme) => alpha(theme.palette.success.main, 0.05), borderRadius: 1 }}>
                    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 0.75 }}>
                      <VerifiedUserIcon sx={{ fontSize: 18, color: 'success.main' }} />
                      <Typography variant="subtitle2" sx={{ fontSize: '0.8rem' }}>Access Control</Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                      "Who has access to customer_insights?" - Audit permissions and grants
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 1.5, bgcolor: (theme) => alpha(theme.palette.warning.main, 0.05), borderRadius: 1 }}>
                    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 0.75 }}>
                      <SecurityIcon sx={{ fontSize: 18, color: 'warning.main' }} />
                      <Typography variant="subtitle2" sx={{ fontSize: '0.8rem' }}>PII Detection</Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                      "List PII-tagged tables" - Identify sensitive data with GDPR/HIPAA tags
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 1.5, bgcolor: (theme) => alpha(theme.palette.error.main, 0.05), borderRadius: 1 }}>
                    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 0.75 }}>
                      <TimelineIcon sx={{ fontSize: 18, color: 'error.main' }} />
                      <Typography variant="subtitle2" sx={{ fontSize: '0.8rem' }}>Data Quality</Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                      "Data quality score for transactions" - Check completeness, freshness, validity
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
              <Typography variant="caption" sx={{ fontSize: '0.72rem', fontStyle: 'italic', display: 'block', mt: 1.5 }}>
                💡 Emphasize: Multi-catalog architecture supports Unity Catalog, AWS Glue, and Cloudera Horizon
              </Typography>
            </CardContent>
          </Card>

          {/* Demo Phase 4 */}
          <Card sx={{ bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Phase 4" color="primary" size="small" sx={{ fontSize: '0.7rem' }} />
                <Typography variant="subtitle2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  Infrastructure & Cost Management (8 mins)
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, fontSize: '0.78rem' }}>
                <strong>Goal:</strong> Demonstrate AWS infrastructure queries and cost optimization
              </Typography>
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.8rem' }}>
                    <CloudIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                    AWS Resource Queries
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary', mb: 0.5 }}>
                    "What EC2 instances are running in us-east-1?" / "Show me S3 bucket sizes"
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.8rem' }}>
                    <BarChartIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                    Cost Analysis
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary', mb: 0.5 }}>
                    "Show cost breakdown by service this month"
                  </Typography>
                </Box>
                <Divider />
                <Box sx={{ bgcolor: (theme) => alpha(theme.palette.success.main, 0.08), p: 1.5, borderRadius: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, fontSize: '0.8rem' }}>
                    💰 Discuss Cost Comparison vs Databricks Genie
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>Genie (50 users)</Typography>
                      <Typography variant="h6" sx={{ color: 'error.main', fontSize: '1rem' }}>$4,200/mo</Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>DataPrism</Typography>
                      <Typography variant="h6" sx={{ color: 'success.main', fontSize: '1rem' }}>$335/mo</Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>Savings</Typography>
                      <Typography variant="h6" sx={{ color: 'success.main', fontSize: '1rem' }}>92%</Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Demo Phase 5 */}
          <Card sx={{ bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Phase 5" color="primary" size="small" sx={{ fontSize: '0.7rem' }} />
                <Typography variant="subtitle2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  Performance & Scalability (5 mins)
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, fontSize: '0.78rem' }}>
                <strong>Goal:</strong> Explain caching strategy and performance optimization
              </Typography>
              <Stack spacing={1.5}>
                <Box>
                  <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 0.75 }}>
                    <CachedIcon sx={{ fontSize: 18, color: 'warning.main' }} />
                    <Typography variant="subtitle2" sx={{ fontSize: '0.8rem' }}>Multi-Tier Caching Architecture</Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary', mb: 1 }}>
                    Layer 1: Redis (exact match, ~50ms) + Layer 2: PostgreSQL pgvector (semantic similarity, ~150ms)
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ fontSize: '0.7rem', color: 'text.secondary' }}>Before Caching</Typography>
                      <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Schema fetch: 2-3s</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ fontSize: '0.7rem', color: 'text.secondary' }}>After Caching</Typography>
                      <Typography variant="body2" sx={{ fontSize: '0.8rem', color: 'success.main' }}>Schema fetch: 50ms (40-60x faster)</Typography>
                    </Grid>
                  </Grid>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.8rem' }}>
                    Self-Hosted pgvector Benefits
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>
                    • $45/month savings vs Pinecone SaaS ($25 vs $70)<br />
                    • Full data control and privacy<br />
                    • 80-90% API call reduction through semantic matching
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Demo Phase 6 */}
          <Card sx={{ bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Phase 6" color="primary" size="small" sx={{ fontSize: '0.7rem' }} />
                <Typography variant="subtitle2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  Enterprise Features & Roadmap (5 mins)
                </Typography>
              </Stack>
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.75, fontSize: '0.8rem' }}>
                    ✅ Current Capabilities
                  </Typography>
                  <Stack spacing={0.5}>
                    {['Azure AD SSO integration', 'Model Context Protocol (MCP) support', 'Multi-catalog governance (Unity/Glue/Horizon)', 'Self-hosted vector caching'].map(item => (
                      <Typography key={item} variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                        • {item}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.75, fontSize: '0.8rem' }}>
                    🚀 Roadmap Highlights
                  </Typography>
                  <Stack spacing={0.5}>
                    {['Role-based access control (RBAC)', 'Automated data quality monitoring', 'Real-time collaboration features', 'Mobile app support'].map(item => (
                      <Typography key={item} variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                        • {item}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Q&A */}
          <Card sx={{ bgcolor: (theme) => alpha(theme.palette.info.main, 0.08), border: 1, borderColor: 'info.main' }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <Chip label="Q&A" color="info" size="small" sx={{ fontSize: '0.7rem' }} />
                <Typography variant="subtitle2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  Questions & Next Steps (5-10 mins)
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ fontSize: '0.78rem', color: 'text.secondary', mb: 1.5 }}>
                Anticipated questions and talking points:
              </Typography>
              <Stack spacing={1}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.78rem' }}>
                    Q: "How does this integrate with our existing data infrastructure?"
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                    A: Works with existing Databricks workspace via API. No migration required. Connect in &lt;5 minutes.
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.78rem' }}>
                    Q: "What about data security and compliance?"
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                    A: All queries execute in your Databricks workspace. Self-hosted caching option. Azure AD SSO support. Full audit trail.
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.78rem' }}>
                    Q: "What's the rollout timeline?"
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                    A: Pilot with 10 users: 1 week. Full deployment (50+ users): 2-4 weeks including training.
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Alert severity="success" sx={{ mt: 2 }}>
          <Typography variant="subtitle2" sx={{ mb: 0.5, fontSize: '0.85rem', fontWeight: 600 }}>
            Demo Success Factors
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
            • Have 2-3 backup queries ready in case of connectivity issues<br />
            • Emphasize cost savings with specific dollar amounts ($46,380 annual savings for 50 users)<br />
            • Show the Comparison page for detailed Genie vs DataPrism analysis<br />
            • Demonstrate both simple and complex governance queries<br />
            • Be prepared to discuss security, compliance, and enterprise scalability
          </Typography>
        </Alert>
      </Box>
    </Box>
  );
}
