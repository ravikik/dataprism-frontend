import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Paper, Chip, Stack, TextField, IconButton,
  alpha, Grid, Divider, Tooltip, LinearProgress, Collapse,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import ScheduleIcon from '@mui/icons-material/Schedule';
import StorageIcon from '@mui/icons-material/Storage';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import BarChartIcon from '@mui/icons-material/BarChart';
import CloudIcon from '@mui/icons-material/Cloud';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import RefreshIcon from '@mui/icons-material/Refresh';

// ── Types ──────────────────────────────────────────────────────────

type StageStatus = 'success' | 'running' | 'failed' | 'pending';
type PipelineHealth = 'healthy' | 'warning' | 'critical';

interface PipelineStage {
  id: string;
  name: string;
  system: string;
  type: 'source' | 'ingestion' | 'transform' | 'analytics' | 'consumer';
  status: StageStatus;
  lastUpdated: string;
  duration?: string;
  tables: string[];
  details?: string;
}

interface Pipeline {
  id: string;
  name: string;
  description: string;
  health: PipelineHealth;
  lastRun: string;
  nextRun: string;
  schedule: string;
  stages: PipelineStage[];
  failureRate: string;
  avgDuration: string;
}

// ── Mock Data ──────────────────────────────────────────────────────

const MOCK_PIPELINES: Pipeline[] = [
  {
    id: 'pl-001',
    name: 'Sales Analytics Pipeline',
    description: 'End-to-end pipeline from Oracle ERP via HVR to Databricks, feeding Power BI dashboards',
    health: 'healthy',
    lastRun: '2026-03-18 06:15:00',
    nextRun: '2026-03-18 12:00:00',
    schedule: 'Every 6 hours',
    failureRate: '2.1%',
    avgDuration: '28 min',
    stages: [
      {
        id: 's1',
        name: 'Oracle ERP',
        system: 'HVR CDC',
        type: 'source',
        status: 'success',
        lastUpdated: '2026-03-18 06:15:00',
        duration: '3 min',
        tables: ['ERP.SALES_ORDERS', 'ERP.ORDER_LINES', 'ERP.CUSTOMERS', 'ERP.PRODUCTS'],
        details: 'CDC change capture via HVR — 12,450 rows replicated',
      },
      {
        id: 's2',
        name: 'Bronze / Landing',
        system: 'Databricks DLT',
        type: 'ingestion',
        status: 'success',
        lastUpdated: '2026-03-18 06:18:00',
        duration: '5 min',
        tables: ['bronze.sales_orders_raw', 'bronze.order_lines_raw', 'bronze.customers_raw', 'bronze.products_raw'],
        details: 'Raw ingestion with schema enforcement, dedup on primary keys',
      },
      {
        id: 's3',
        name: 'Silver / Cleaned',
        system: 'Databricks DLT',
        type: 'transform',
        status: 'success',
        lastUpdated: '2026-03-18 06:25:00',
        duration: '8 min',
        tables: ['silver.sales_orders', 'silver.order_lines', 'silver.customers', 'silver.products'],
        details: 'Data cleansing, type casting, SCD2 merge for customers',
      },
      {
        id: 's4',
        name: 'Gold / Analytics',
        system: 'Databricks DLT',
        type: 'analytics',
        status: 'success',
        lastUpdated: '2026-03-18 06:38:00',
        duration: '10 min',
        tables: ['gold.sales_summary', 'gold.dealer_performance', 'gold.regional_trends', 'gold.monthly_revenue'],
        details: 'Aggregated analytics tables, materialized views, star schema',
      },
      {
        id: 's5',
        name: 'Power BI / Tableau',
        system: 'BI Tools',
        type: 'consumer',
        status: 'success',
        lastUpdated: '2026-03-18 06:43:00',
        duration: '2 min',
        tables: ['Sales Dashboard', 'Executive KPIs', 'Regional Heatmap'],
        details: 'Semantic model refresh, 3 dashboards updated',
      },
    ],
  },
  {
    id: 'pl-002',
    name: 'Customer 360 Pipeline',
    description: 'Unified customer profile from Salesforce CRM + support tickets via HVR to analytics',
    health: 'warning',
    lastRun: '2026-03-18 05:00:00',
    nextRun: '2026-03-18 08:00:00',
    schedule: 'Every 3 hours',
    failureRate: '8.5%',
    avgDuration: '42 min',
    stages: [
      {
        id: 's1',
        name: 'Salesforce CRM',
        system: 'HVR CDC',
        type: 'source',
        status: 'success',
        lastUpdated: '2026-03-18 05:00:00',
        duration: '5 min',
        tables: ['SF.ACCOUNTS', 'SF.CONTACTS', 'SF.OPPORTUNITIES', 'SF.CASES'],
        details: 'CDC change capture via HVR — 8,230 rows replicated',
      },
      {
        id: 's2',
        name: 'Bronze / Landing',
        system: 'Databricks DLT',
        type: 'ingestion',
        status: 'success',
        lastUpdated: '2026-03-18 05:06:00',
        duration: '6 min',
        tables: ['bronze.accounts_raw', 'bronze.contacts_raw', 'bronze.opportunities_raw', 'bronze.cases_raw'],
        details: 'Raw ingestion with schema validation',
      },
      {
        id: 's3',
        name: 'Silver / Cleaned',
        system: 'Databricks DLT',
        type: 'transform',
        status: 'failed',
        lastUpdated: '2026-03-18 05:18:00',
        duration: '12 min',
        tables: ['silver.accounts', 'silver.contacts', 'silver.opportunities', 'silver.cases'],
        details: 'FAILED: Schema evolution conflict — new column "preferred_channel" in SF.CONTACTS not in target schema',
      },
      {
        id: 's4',
        name: 'Gold / Customer 360',
        system: 'Databricks DLT',
        type: 'analytics',
        status: 'pending',
        lastUpdated: '2026-03-17 22:38:00',
        duration: '-',
        tables: ['gold.customer_360', 'gold.churn_risk_scores', 'gold.customer_segments'],
        details: 'Blocked by Silver stage failure — using stale data from last successful run',
      },
      {
        id: 's5',
        name: 'Looker / dbt Metrics',
        system: 'BI Tools',
        type: 'consumer',
        status: 'pending',
        lastUpdated: '2026-03-17 22:45:00',
        duration: '-',
        tables: ['Customer 360 Dashboard', 'Churn Prediction', 'Segment Explorer'],
        details: 'Downstream refresh blocked — dashboards showing stale data',
      },
    ],
  },
  {
    id: 'pl-003',
    name: 'Inventory & Supply Chain',
    description: 'Real-time inventory tracking from SAP + warehouse sensors via HVR to operational dashboards',
    health: 'critical',
    lastRun: '2026-03-18 04:30:00',
    nextRun: '2026-03-18 05:30:00',
    schedule: 'Every hour',
    failureRate: '22.3%',
    avgDuration: '18 min',
    stages: [
      {
        id: 's1',
        name: 'SAP + IoT Sensors',
        system: 'HVR CDC',
        type: 'source',
        status: 'failed',
        lastUpdated: '2026-03-18 04:30:00',
        duration: '2 min',
        tables: ['SAP.INVENTORY', 'SAP.PURCHASE_ORDERS', 'IOT.SENSOR_READINGS', 'IOT.WAREHOUSE_TEMPS'],
        details: 'FAILED: HVR agent connection timeout to SAP system — network issue suspected',
      },
      {
        id: 's2',
        name: 'Bronze / Landing',
        system: 'Databricks DLT',
        type: 'ingestion',
        status: 'pending',
        lastUpdated: '2026-03-18 03:33:00',
        duration: '-',
        tables: ['bronze.inventory_raw', 'bronze.purchase_orders_raw', 'bronze.sensor_readings_raw'],
        details: 'Waiting for source — no new data available',
      },
      {
        id: 's3',
        name: 'Silver / Cleaned',
        system: 'Databricks DLT',
        type: 'transform',
        status: 'pending',
        lastUpdated: '2026-03-18 03:40:00',
        duration: '-',
        tables: ['silver.inventory', 'silver.purchase_orders', 'silver.sensor_metrics'],
        details: 'Blocked by ingestion stage',
      },
      {
        id: 's4',
        name: 'Gold / Operations',
        system: 'Databricks DLT',
        type: 'analytics',
        status: 'pending',
        lastUpdated: '2026-03-18 03:50:00',
        duration: '-',
        tables: ['gold.inventory_levels', 'gold.reorder_alerts', 'gold.supply_chain_kpis'],
        details: 'Stale data — last successful run 1 hour ago',
      },
      {
        id: 's5',
        name: 'Grafana / Alerts',
        system: 'BI Tools',
        type: 'consumer',
        status: 'pending',
        lastUpdated: '2026-03-18 03:52:00',
        duration: '-',
        tables: ['Inventory Monitor', 'Reorder Dashboard', 'Warehouse Alerts'],
        details: 'Alerting on stale data — SLA breach in 28 minutes',
      },
    ],
  },
];

const EXAMPLE_FAILURE_QUESTIONS = [
  'Show me all failed pipelines in the last 24 hours',
  'Why did the Customer 360 pipeline fail?',
  'What is the failure rate trend for inventory pipeline?',
  'Show root cause analysis for the latest SAP ingestion failure',
  'Which pipelines have SLA breaches this week?',
  'List all schema evolution errors in the last 7 days',
];

// ── Helpers ────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<StageStatus, { color: string; icon: React.ReactNode; label: string }> = {
  success: { color: '#10B981', icon: <CheckCircleIcon sx={{ fontSize: 18 }} />, label: 'Success' },
  running: { color: '#3B82F6', icon: <RefreshIcon sx={{ fontSize: 18, animation: 'spin 1s linear infinite', '@keyframes spin': { '100%': { transform: 'rotate(360deg)' } } }} />, label: 'Running' },
  failed:  { color: '#EF4444', icon: <ErrorIcon sx={{ fontSize: 18 }} />,       label: 'Failed' },
  pending: { color: '#9CA3AF', icon: <ScheduleIcon sx={{ fontSize: 18 }} />,    label: 'Pending' },
};

const HEALTH_CONFIG: Record<PipelineHealth, { color: string; label: string }> = {
  healthy:  { color: '#10B981', label: 'Healthy' },
  warning:  { color: '#F59E0B', label: 'Warning' },
  critical: { color: '#EF4444', label: 'Critical' },
};

const STAGE_ICONS: Record<string, React.ReactNode> = {
  source:    <CloudIcon />,
  ingestion: <StorageIcon />,
  transform: <SyncAltIcon />,
  analytics: <BarChartIcon />,
  consumer:  <BarChartIcon />,
};

// ── Flow Visualization ─────────────────────────────────────────────

function PipelineFlowDiagram({ pipeline }: { pipeline: Pipeline }) {
  return (
    <Box sx={{ py: 3, px: 1, overflowX: 'auto' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 0,
          minWidth: 'max-content',
        }}
      >
        {pipeline.stages.map((stage, idx) => {
          const statusCfg = STATUS_CONFIG[stage.status];
          const isLast = idx === pipeline.stages.length - 1;

          return (
            <Box key={stage.id} sx={{ display: 'flex', alignItems: 'flex-start' }}>
              {/* Stage Node */}
              <Paper
                elevation={0}
                sx={{
                  width: 200,
                  p: 2,
                  border: '2px solid',
                  borderColor: statusCfg.color,
                  borderRadius: 2,
                  bgcolor: (theme) => alpha(statusCfg.color, theme.palette.mode === 'dark' ? 0.08 : 0.04),
                  position: 'relative',
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 4px 12px ${alpha(statusCfg.color, 0.25)}`,
                  },
                }}
              >
                {/* Stage Type Label */}
                <Chip
                  label={stage.type.charAt(0).toUpperCase() + stage.type.slice(1)}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: -12,
                    left: 12,
                    fontSize: '0.65rem',
                    height: 22,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                />

                {/* Icon + Name */}
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5, mb: 1 }}>
                  <Box sx={{ color: statusCfg.color, display: 'flex' }}>
                    {STAGE_ICONS[stage.type]}
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                    {stage.name}
                  </Typography>
                </Stack>

                {/* System */}
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
                  {stage.system}
                </Typography>

                {/* Status Badge */}
                <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 1 }}>
                  <Box sx={{ color: statusCfg.color, display: 'flex' }}>{statusCfg.icon}</Box>
                  <Typography variant="caption" sx={{ fontWeight: 600, color: statusCfg.color }}>
                    {statusCfg.label}
                  </Typography>
                  {stage.duration && stage.duration !== '-' && (
                    <Typography variant="caption" sx={{ color: 'text.secondary', ml: 0.5 }}>
                      ({stage.duration})
                    </Typography>
                  )}
                </Stack>

                {/* Tables */}
                <Box sx={{ mt: 1 }}>
                  {stage.tables.slice(0, 3).map((t) => (
                    <Typography
                      key={t}
                      variant="caption"
                      sx={{
                        display: 'block',
                        color: 'text.secondary',
                        fontSize: '0.68rem',
                        lineHeight: 1.6,
                        fontFamily: '"JetBrains Mono", monospace',
                      }}
                    >
                      {t}
                    </Typography>
                  ))}
                  {stage.tables.length > 3 && (
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                      +{stage.tables.length - 3} more
                    </Typography>
                  )}
                </Box>

                {/* Last Updated */}
                <Typography
                  variant="caption"
                  sx={{ display: 'block', mt: 1, color: 'text.secondary', fontSize: '0.65rem' }}
                >
                  {stage.lastUpdated}
                </Typography>
              </Paper>

              {/* Arrow Connector */}
              {!isLast && (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    alignSelf: 'center',
                    px: 0.5,
                    mt: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 2,
                      bgcolor: pipeline.stages[idx + 1].status === 'failed'
                        ? '#EF4444'
                        : pipeline.stages[idx + 1].status === 'pending'
                          ? (theme) => alpha(theme.palette.text.secondary, 0.25)
                          : '#10B981',
                      position: 'relative',
                    }}
                  >
                    <ArrowForwardIcon
                      sx={{
                        position: 'absolute',
                        right: -10,
                        top: -9,
                        fontSize: 20,
                        color: pipeline.stages[idx + 1].status === 'failed'
                          ? '#EF4444'
                          : pipeline.stages[idx + 1].status === 'pending'
                            ? 'text.secondary'
                            : '#10B981',
                        opacity: pipeline.stages[idx + 1].status === 'pending' ? 0.4 : 1,
                      }}
                    />
                  </Box>
                </Box>
              )}
            </Box>
          );
        })}
      </Box>

      {/* Details bar for failed/warning stages */}
      {pipeline.stages.filter(s => s.status === 'failed').map(stage => (
        <Paper
          key={`err-${stage.id}`}
          elevation={0}
          sx={{
            mt: 2,
            p: 1.5,
            bgcolor: (theme) => alpha('#EF4444', theme.palette.mode === 'dark' ? 0.1 : 0.05),
            border: '1px solid',
            borderColor: alpha('#EF4444', 0.3),
            borderRadius: 1.5,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="flex-start">
            <ErrorIcon sx={{ color: '#EF4444', fontSize: 18, mt: 0.25 }} />
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#EF4444' }}>
                {stage.name} — Failure Details
              </Typography>
              <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 0.25 }}>
                {stage.details}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      ))}
    </Box>
  );
}

// ── Pipeline Card ──────────────────────────────────────────────────

function PipelineCard({
  pipeline,
  expanded,
  onToggle,
}: {
  pipeline: Pipeline;
  expanded: boolean;
  onToggle: () => void;
}) {
  const healthCfg = HEALTH_CONFIG[pipeline.health];
  const failedStages = pipeline.stages.filter(s => s.status === 'failed').length;
  const successStages = pipeline.stages.filter(s => s.status === 'success').length;
  const progress = (successStages / pipeline.stages.length) * 100;

  return (
    <Paper
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: expanded ? healthCfg.color : 'divider',
        borderRadius: 2,
        overflow: 'hidden',
        transition: 'all 0.2s',
        ...(expanded && {
          boxShadow: `0 0 0 1px ${alpha(healthCfg.color, 0.3)}`,
        }),
      }}
    >
      {/* Pipeline Header */}
      <Box
        onClick={onToggle}
        sx={{
          p: 2,
          cursor: 'pointer',
          '&:hover': {
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
          },
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
            <AccountTreeIcon sx={{ color: healthCfg.color, fontSize: 28 }} />
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {pipeline.name}
                </Typography>
                <Chip
                  label={healthCfg.label}
                  size="small"
                  sx={{
                    bgcolor: alpha(healthCfg.color, 0.12),
                    color: healthCfg.color,
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    height: 24,
                  }}
                />
                {failedStages > 0 && (
                  <Chip
                    icon={<ErrorIcon sx={{ fontSize: 14 }} />}
                    label={`${failedStages} failed`}
                    size="small"
                    sx={{
                      bgcolor: alpha('#EF4444', 0.12),
                      color: '#EF4444',
                      fontWeight: 600,
                      fontSize: '0.7rem',
                      height: 24,
                      '& .MuiChip-icon': { color: '#EF4444' },
                    }}
                  />
                )}
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
                {pipeline.description}
              </Typography>
            </Box>
          </Stack>

          {/* Stats */}
          <Stack direction="row" spacing={3} alignItems="center" sx={{ mr: 1 }}>
            <Tooltip title="Failure rate (30 days)">
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  Failure Rate
                </Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: parseFloat(pipeline.failureRate) > 10 ? '#EF4444' : parseFloat(pipeline.failureRate) > 5 ? '#F59E0B' : '#10B981',
                  }}
                >
                  {pipeline.failureRate}
                </Typography>
              </Box>
            </Tooltip>
            <Tooltip title="Average pipeline duration">
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  Avg Duration
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  {pipeline.avgDuration}
                </Typography>
              </Box>
            </Tooltip>
            <Tooltip title="Schedule">
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  Schedule
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>
                  {pipeline.schedule}
                </Typography>
              </Box>
            </Tooltip>
            <IconButton size="small">
              {expanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </IconButton>
          </Stack>
        </Stack>

        {/* Progress Bar */}
        <Box sx={{ mt: 1.5 }}>
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Last run: {pipeline.lastRun}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {successStages}/{pipeline.stages.length} stages complete
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: (theme) => alpha(theme.palette.text.secondary, 0.1),
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
                bgcolor: failedStages > 0 ? '#EF4444' : progress === 100 ? '#10B981' : '#F59E0B',
              },
            }}
          />
        </Box>
      </Box>

      {/* Expanded Flow Diagram */}
      <Collapse in={expanded}>
        <Divider />
        <Box sx={{ px: 2, pb: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 2, mb: 0.5 }}>
            Pipeline Flow — Upstream to Downstream
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
            Next scheduled run: {pipeline.nextRun}
          </Typography>
          <PipelineFlowDiagram pipeline={pipeline} />
        </Box>
      </Collapse>
    </Paper>
  );
}

// ── Main Page ──────────────────────────────────────────────────────

export default function PipelineHealthPage() {
  const navigate = useNavigate();
  const [expandedPipeline, setExpandedPipeline] = useState<string | null>(MOCK_PIPELINES[0].id);
  const [nlQuestion, setNlQuestion] = useState('');

  const handleAskQuestion = () => {
    if (!nlQuestion.trim()) return;
    navigate('/chat', { state: { question: nlQuestion.trim() } });
    setNlQuestion('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAskQuestion();
    }
  };

  const healthyCount = MOCK_PIPELINES.filter(p => p.health === 'healthy').length;
  const warningCount = MOCK_PIPELINES.filter(p => p.health === 'warning').length;
  const criticalCount = MOCK_PIPELINES.filter(p => p.health === 'critical').length;

  return (
    <Box sx={{ height: '100%', overflow: 'auto', display: 'flex', flexDirection: 'column', pt: 3, px: 3, pb: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', width: '100%' }}>

        {/* Header */}
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" sx={{ mb: 2 }}>
          <AccountTreeIcon sx={{ fontSize: 40, color: 'primary.main' }} />
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Pipeline Health
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Databricks pipeline lifecycle monitoring — HVR sources to BI consumers
            </Typography>
          </Box>
        </Stack>

        {/* Health Summary Chips */}
        <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ mb: 3 }}>
          <Chip
            icon={<CheckCircleIcon sx={{ fontSize: 16 }} />}
            label={`${healthyCount} Healthy`}
            sx={{
              bgcolor: alpha('#10B981', 0.12),
              color: '#10B981',
              fontWeight: 600,
              '& .MuiChip-icon': { color: '#10B981' },
            }}
          />
          <Chip
            icon={<WarningIcon sx={{ fontSize: 16 }} />}
            label={`${warningCount} Warning`}
            sx={{
              bgcolor: alpha('#F59E0B', 0.12),
              color: '#F59E0B',
              fontWeight: 600,
              '& .MuiChip-icon': { color: '#F59E0B' },
            }}
          />
          <Chip
            icon={<ErrorIcon sx={{ fontSize: 16 }} />}
            label={`${criticalCount} Critical`}
            sx={{
              bgcolor: alpha('#EF4444', 0.12),
              color: '#EF4444',
              fontWeight: 600,
              '& .MuiChip-icon': { color: '#EF4444' },
            }}
          />
          <Chip
            label={`${MOCK_PIPELINES.length} Total`}
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Natural Language Query Section */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            mb: 3,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.04 : 0.02),
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
            Ask about Pipeline Failures
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.5 }}>
            Use natural language to investigate job failures, root causes, and SLA breaches
          </Typography>

          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              size="small"
              placeholder="e.g. Why did the Customer 360 pipeline fail? Show root cause analysis..."
              value={nlQuestion}
              onChange={(e) => setNlQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
            <IconButton
              onClick={handleAskQuestion}
              disabled={!nlQuestion.trim()}
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                borderRadius: 2,
                px: 2,
                '&:hover': { bgcolor: 'primary.dark' },
                '&.Mui-disabled': { bgcolor: 'action.disabledBackground' },
              }}
            >
              <SendIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Stack>

          {/* Example Questions */}
          <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {EXAMPLE_FAILURE_QUESTIONS.map((q) => (
              <Chip
                key={q}
                label={q}
                size="small"
                variant="outlined"
                onClick={() => {
                  navigate('/chat', { state: { question: q } });
                }}
                sx={{
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  '&:hover': {
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                    borderColor: 'primary.main',
                  },
                }}
              />
            ))}
          </Box>
        </Paper>

        {/* Pipeline List */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
          Pipeline Lifecycle Overview
        </Typography>

        <Stack spacing={2}>
          {MOCK_PIPELINES.map((pipeline) => (
            <PipelineCard
              key={pipeline.id}
              pipeline={pipeline}
              expanded={expandedPipeline === pipeline.id}
              onToggle={() =>
                setExpandedPipeline(expandedPipeline === pipeline.id ? null : pipeline.id)
              }
            />
          ))}
        </Stack>

        {/* Legend */}
        <Paper elevation={0} sx={{ mt: 3, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
            PIPELINE FLOW LEGEND
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Stack direction="row" spacing={1} alignItems="center">
                <CloudIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  <b>Source</b> — HVR CDC from Oracle, SAP, Salesforce
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Stack direction="row" spacing={1} alignItems="center">
                <StorageIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  <b>Ingestion</b> — Bronze/Landing raw tables (DLT)
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Stack direction="row" spacing={1} alignItems="center">
                <SyncAltIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  <b>Transform</b> — Silver/Cleaned (cleanse, merge)
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Stack direction="row" spacing={1} alignItems="center">
                <BarChartIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  <b>Analytics / Consumer</b> — Gold tables + BI tools
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Paper>

      </Box>
    </Box>
  );
}
