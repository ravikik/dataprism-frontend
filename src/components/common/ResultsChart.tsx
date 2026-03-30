import { useState, useMemo } from 'react';
import {
  Box, Typography, ToggleButtonGroup, ToggleButton, FormControl,
  InputLabel, Select, MenuItem, Stack, Tooltip, IconButton, Chip,
} from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import PieChartIcon from '@mui/icons-material/PieChart';
import AreaChartIcon from '@mui/icons-material/StackedLineChart';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, Cell,
} from 'recharts';

type ChartType = 'bar' | 'line' | 'pie' | 'area';

interface ResultsChartProps {
  columns: string[];
  rows: string[][];
}

const COLORS = [
  '#4F46E5', '#EC4899', '#10B981', '#F59E0B', '#6366F1',
  '#EF4444', '#14B8A6', '#8B5CF6', '#F97316', '#06B6D4',
];

function isNumeric(value: string): boolean {
  if (!value || value === '' || value === 'null' || value === 'NULL') return false;
  return !isNaN(Number(value));
}

function detectColumnTypes(columns: string[], rows: string[][]): { numeric: number[]; categorical: number[] } {
  const numeric: number[] = [];
  const categorical: number[] = [];
  columns.forEach((_, ci) => {
    const sampleValues = rows.slice(0, 20).map(r => r[ci]);
    const numericCount = sampleValues.filter(v => isNumeric(v)).length;
    if (numericCount > sampleValues.length * 0.6) {
      numeric.push(ci);
    } else {
      categorical.push(ci);
    }
  });
  return { numeric, categorical };
}

export default function ResultsChart({ columns, rows }: ResultsChartProps) {
  const { numeric, categorical } = useMemo(() => detectColumnTypes(columns, rows), [columns, rows]);

  const [chartType, setChartType] = useState<ChartType>('bar');
  const [labelCol, setLabelCol] = useState<number>(() => categorical[0] ?? 0);
  const [valueColumns, setValueColumns] = useState<number[]>(() => numeric.length > 0 ? [numeric[0]] : []);

  const chartData = useMemo(() => {
    return rows.slice(0, 200).map(row => {
      const entry: Record<string, string | number> = { label: row[labelCol] ?? '' };
      valueColumns.forEach(vi => {
        entry[columns[vi]] = Number(row[vi]) || 0;
      });
      return entry;
    });
  }, [rows, columns, labelCol, valueColumns]);

  const pieData = useMemo(() => {
    const vc = valueColumns[0];
    if (vc === undefined) return [];
    return rows.slice(0, 30).map(row => ({
      name: row[labelCol] ?? '',
      value: Number(row[vc]) || 0,
    }));
  }, [rows, labelCol, valueColumns]);

  if (numeric.length === 0) {
    return (
      <Box sx={{ p: 2, textAlign: 'center', opacity: 0.6 }}>
        <Typography variant="body2">No numeric columns detected for charting.</Typography>
      </Box>
    );
  }

  const toggleValueCol = (ci: number) => {
    setValueColumns(prev =>
      prev.includes(ci) ? prev.filter(v => v !== ci) : [...prev, ci]
    );
  };

  const swapAxes = () => {
    if (valueColumns.length === 1 && categorical.length > 0) {
      const currentLabel = labelCol;
      const currentValue = valueColumns[0];
      if (categorical.includes(currentValue) || numeric.includes(currentLabel)) {
        setLabelCol(currentValue);
        setValueColumns([currentLabel]);
      }
    }
  };

  const renderChart = () => {
    const activeValueCols = valueColumns.filter(v => v !== undefined);
    if (activeValueCols.length === 0) return null;

    switch (chartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={chartData.length > 20 ? Math.floor(chartData.length / 15) : 0} />
              <YAxis tick={{ fontSize: 11 }} />
              <RechartsTooltip contentStyle={{ fontSize: 12 }} />
              {activeValueCols.length > 1 && <Legend wrapperStyle={{ fontSize: 11 }} />}
              {activeValueCols.map((vi, i) => (
                <Bar key={vi} dataKey={columns[vi]} fill={COLORS[i % COLORS.length]} radius={[3, 3, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={chartData.length > 20 ? Math.floor(chartData.length / 15) : 0} />
              <YAxis tick={{ fontSize: 11 }} />
              <RechartsTooltip contentStyle={{ fontSize: 12 }} />
              {activeValueCols.length > 1 && <Legend wrapperStyle={{ fontSize: 11 }} />}
              {activeValueCols.map((vi, i) => (
                <Line key={vi} type="monotone" dataKey={columns[vi]} stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={{ r: 3 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={chartData.length > 20 ? Math.floor(chartData.length / 15) : 0} />
              <YAxis tick={{ fontSize: 11 }} />
              <RechartsTooltip contentStyle={{ fontSize: 12 }} />
              {activeValueCols.length > 1 && <Legend wrapperStyle={{ fontSize: 11 }} />}
              {activeValueCols.map((vi, i) => (
                <Area key={vi} type="monotone" dataKey={columns[vi]} stroke={COLORS[i % COLORS.length]} fill={COLORS[i % COLORS.length]} fillOpacity={0.2} strokeWidth={2} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={((props: any) => `${props.name} (${((props.percent ?? 0) * 100).toFixed(0)}%)`) as any}
                labelLine={{ strokeWidth: 1 }}
                style={{ fontSize: 11 }}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip contentStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <Box>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
        <ToggleButtonGroup
          value={chartType}
          exclusive
          onChange={(_, v) => v && setChartType(v)}
          size="small"
          sx={{ '& .MuiToggleButton-root': { px: 1, py: 0.5 } }}
        >
          <ToggleButton value="bar"><Tooltip title="Bar Chart"><BarChartIcon sx={{ fontSize: 18 }} /></Tooltip></ToggleButton>
          <ToggleButton value="line"><Tooltip title="Line Chart"><ShowChartIcon sx={{ fontSize: 18 }} /></Tooltip></ToggleButton>
          <ToggleButton value="area"><Tooltip title="Area Chart"><AreaChartIcon sx={{ fontSize: 18 }} /></Tooltip></ToggleButton>
          <ToggleButton value="pie"><Tooltip title="Pie Chart"><PieChartIcon sx={{ fontSize: 18 }} /></Tooltip></ToggleButton>
        </ToggleButtonGroup>

        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel sx={{ fontSize: '0.75rem' }}>Label</InputLabel>
          <Select
            value={labelCol}
            label="Label"
            onChange={e => setLabelCol(Number(e.target.value))}
            sx={{ fontSize: '0.75rem' }}
          >
            {columns.map((col, ci) => (
              <MenuItem key={ci} value={ci} sx={{ fontSize: '0.75rem' }}>{col}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Tooltip title="Swap axes">
          <IconButton size="small" onClick={swapAxes}>
            <SwapHorizIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>

        <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
          {numeric.map(ci => (
            <Chip
              key={ci}
              label={columns[ci]}
              size="small"
              variant={valueColumns.includes(ci) ? 'filled' : 'outlined'}
              color={valueColumns.includes(ci) ? 'primary' : 'default'}
              onClick={() => toggleValueCol(ci)}
              sx={{ fontSize: '0.7rem', height: 24 }}
            />
          ))}
        </Stack>
      </Stack>
      {renderChart()}
    </Box>
  );
}
