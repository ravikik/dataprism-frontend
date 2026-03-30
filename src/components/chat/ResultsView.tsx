import { useState } from 'react';
import {
  Box, Typography, Stack, ToggleButtonGroup, ToggleButton, Tooltip,
  Table, TableHead, TableRow, TableCell, TableBody, TableContainer,
} from '@mui/material';
import TableChartIcon from '@mui/icons-material/TableChart';
import BarChartIcon from '@mui/icons-material/BarChart';
import ResultsChart from '../common/ResultsChart';

interface ResultsViewProps {
  results: {
    columns: string[];
    rows: string[][];
    rowCount: number;
    truncated: boolean;
  };
}

export default function ResultsView({ results }: ResultsViewProps) {
  const [view, setView] = useState<'table' | 'chart'>('table');

  return (
    <Box sx={{ mt: 1 }}>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
        <Typography variant="caption" color="text.secondary" sx={{ flex: 1 }}>
          {results.rowCount} row{results.rowCount !== 1 ? 's' : ''}
          {results.truncated ? ' (truncated)' : ''}
        </Typography>
        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={(_, v) => v && setView(v)}
          size="small"
          sx={{ '& .MuiToggleButton-root': { px: 0.75, py: 0.25 } }}
        >
          <ToggleButton value="table">
            <Tooltip title="Table"><TableChartIcon sx={{ fontSize: 16 }} /></Tooltip>
          </ToggleButton>
          <ToggleButton value="chart">
            <Tooltip title="Chart"><BarChartIcon sx={{ fontSize: 16 }} /></Tooltip>
          </ToggleButton>
        </ToggleButtonGroup>
      </Stack>
      {view === 'table' ? (
        <TableContainer sx={{ maxHeight: 300, mt: 0.5 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                {results.columns.map(col => (
                  <TableCell key={col} sx={{ fontWeight: 700, fontSize: '0.75rem', py: 0.5 }}>{col}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {results.rows.slice(0, 100).map((row, ri) => (
                <TableRow key={ri}>
                  {row.map((cell, ci) => (
                    <TableCell key={ci} sx={{ fontSize: '0.75rem', py: 0.3 }}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <ResultsChart columns={results.columns} rows={results.rows} />
      )}
    </Box>
  );
}
