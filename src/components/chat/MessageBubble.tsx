import {
  Box, Paper, Typography, Alert, Stack, IconButton, Tooltip, Button,
  CircularProgress, Chip,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SyntaxHighlighter from '../common/SyntaxHighlighter';
import ResultsView from './ResultsView';
import type { Message } from '../../hooks/useConversations';

interface MessageBubbleProps {
  message: Message;
  isExecuting: boolean;
  onExecuteSQL: () => void;
  canExecute: boolean;
}

export default function MessageBubble({ message, isExecuting, onExecuteSQL, canExecute }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  const copySQL = (sql: string) => {
    navigator.clipboard.writeText(sql);
  };

  return (
    <Box sx={{
      mb: 2.5,
      display: 'flex',
      gap: 1.5,
      flexDirection: isUser ? 'row-reverse' : 'row',
      alignItems: 'flex-start',
    }}>
      <Box sx={{
        width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        bgcolor: isUser ? 'primary.main' : 'secondary.main',
        color: '#fff',
      }}>
        {isUser ? <PersonIcon sx={{ fontSize: 18 }} /> : <AutoAwesomeIcon sx={{ fontSize: 18 }} />}
      </Box>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          maxWidth: '75%',
          bgcolor: isUser
            ? (theme: any) => theme.palette.mode === 'dark' ? 'rgba(79,70,229,0.15)' : 'rgba(79,70,229,0.08)'
            : 'background.paper',
          border: 1,
          borderColor: isUser
            ? (theme: any) => theme.palette.mode === 'dark' ? 'rgba(79,70,229,0.3)' : 'rgba(79,70,229,0.15)'
            : 'divider',
          borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
        }}
      >
        {isUser ? (
          <Typography variant="body2">{message.content}</Typography>
        ) : (
          <>
            {message.error && (
              <Alert severity="error" sx={{ mb: 1, fontSize: '0.75rem' }}>{message.error}</Alert>
            )}
            {message.explanation && (
              <Typography variant="body2" sx={{ mb: 1, lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                {message.explanation}
              </Typography>
            )}
            {message.mode === 'demo' && (
              <Chip
                label="Demo Mode"
                size="small"
                variant="outlined"
                color="warning"
                sx={{ fontSize: '0.65rem', height: 20, mb: 1 }}
              />
            )}
            {message.sql && (
              <Box sx={{ mb: 1 }}>
                <SyntaxHighlighter code={message.sql} language="sql" maxHeight={200} />
                <Stack direction="row" spacing={0.5} sx={{ mt: 0.75 }}>
                  <Tooltip title="Copy SQL">
                    <IconButton size="small" onClick={() => copySQL(message.sql!)}>
                      <ContentCopyIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                  {!message.results && (
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={isExecuting ? <CircularProgress size={14} /> : <PlayArrowIcon />}
                      onClick={onExecuteSQL}
                      disabled={!canExecute || isExecuting}
                    >
                      Execute
                    </Button>
                  )}
                </Stack>
              </Box>
            )}
            {message.results && <ResultsView results={message.results} />}
          </>
        )}
      </Paper>
    </Box>
  );
}
