import { useState, useCallback, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Box, Typography, TextField, Paper, Chip, Stack,
  CircularProgress, IconButton, Divider, Tooltip, Drawer,
  Alert, Button,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import HistoryIcon from '@mui/icons-material/History';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import MessageBubble from '../components/chat/MessageBubble';
import ConversationDrawer from '../components/chat/ConversationDrawer';
import { useConversations, buildConversationSummary } from '../hooks/useConversations';
import type { Message } from '../hooks/useConversations';
import {
  chatWithPrismAI, executeSQL, checkAIConfig,
  getAuthStatus, getOAuthConfig, initiateOAuthLogin, logout,
  type AuthStatus, type OAuthConfig,
} from '../services/api';
import { addTokenUsage } from '../hooks/useTokenStats';
import {
  getAnthropicKey, setAnthropicKey,
  getDatabricksConfig, setDatabricksConfig,
  getAWSConfig, setAWSConfig,
} from '../services/credentials';

const EXAMPLE_QUESTIONS = [
  'Average reviews per franchise',
  'Top dealers by performance',
  'Sales breakdown by region',
  'Monthly sales trend',
  'Best selling models',
  'Show lineage for sales_summary table',
  'Who has access to customer_insights.customers?',
  'Data quality metrics for transactions table',
  'List all PII-tagged tables',
  'Recent audit logs for sales schema',
];

function SettingsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [apiKey, setApiKey] = useState(getAnthropicKey);
  const [dbHost, setDbHost] = useState(() => getDatabricksConfig().host);
  const [dbToken, setDbToken] = useState(() => getDatabricksConfig().token);
  const [dbWarehouse, setDbWarehouse] = useState(() => getDatabricksConfig().warehouseId);
  const [awsAccess, setAwsAccess] = useState(() => getAWSConfig().accessKeyId);
  const [awsSecret, setAwsSecret] = useState(() => getAWSConfig().secretAccessKey);
  const [awsRegion, setAwsRegion] = useState(() => getAWSConfig().region);
  const [saved, setSaved] = useState(false);
  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [oauthConfig, setOAuthConfig] = useState<OAuthConfig | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (open) {
      getAuthStatus().then(setAuthStatus).catch(() => setAuthStatus(null));
      getOAuthConfig().then(setOAuthConfig).catch(() => setOAuthConfig(null));
    }
  }, [open]);

  const handleSave = () => {
    setAnthropicKey(apiKey);
    setDatabricksConfig(dbHost, dbToken, dbWarehouse);
    setAWSConfig(awsAccess, awsSecret, awsRegion);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleOAuthLogin = async () => {
    try {
      const { authUrl } = await initiateOAuthLogin();
      window.location.href = authUrl;
    } catch (err: any) {
      alert(`OAuth login failed: ${err.message}`);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      setAuthStatus(null);
      window.location.reload();
    } catch (err: any) {
      alert(`Logout failed: ${err.message}`);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDrawer-paper': { width: 400, p: 3 } }}
    >
      <Typography variant="h6" sx={{ mb: 2 }}>Settings</Typography>

      {/* OAuth Authentication Status */}
      {oauthConfig?.oauthEnabled && (
        <>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
            Databricks Authentication
          </Typography>
          {authStatus?.authenticated && authStatus.authMethod === 'oauth' ? (
            <Paper elevation={0} sx={{ p: 2, mb: 2, bgcolor: 'success.main', color: 'success.contrastText' }}>
              <Stack spacing={1}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  ✓ Authenticated via OAuth
                </Typography>
                <Typography variant="caption">
                  User: {authStatus.user?.displayName || authStatus.user?.username}
                </Typography>
                {authStatus.user?.email && (
                  <Typography variant="caption">
                    Email: {authStatus.user.email}
                  </Typography>
                )}
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  sx={{ mt: 1, color: 'inherit', borderColor: 'inherit' }}
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </Button>
              </Stack>
            </Paper>
          ) : (
            <Paper elevation={0} sx={{ p: 2, mb: 2, bgcolor: 'action.hover' }}>
              <Typography variant="body2" sx={{ mb: 1.5, color: 'text.secondary' }}>
                Sign in with your Databricks account for secure, user-based access control.
              </Typography>
              <Button
                variant="contained"
                size="small"
                onClick={handleOAuthLogin}
                fullWidth
              >
                Sign in with Databricks
              </Button>
            </Paper>
          )}
          <Divider sx={{ my: 2 }} />
        </>
      )}

      <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>Claude AI</Typography>
      <TextField
        fullWidth size="small" label="Anthropic API Key"
        type="password" value={apiKey}
        onChange={e => setApiKey(e.target.value)}
        placeholder="sk-ant-..."
        helperText="Optional — enables AI-powered responses"
        sx={{ mb: 2 }}
      />

      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
        Databricks (Legacy PAT)
      </Typography>
      <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1.5, display: 'block' }}>
        {oauthConfig?.oauthEnabled
          ? 'OAuth is recommended. PAT is for fallback only.'
          : 'Personal Access Token for Databricks workspace'}
      </Typography>
      <Stack spacing={1.5} sx={{ mb: 2 }}>
        <TextField fullWidth size="small" label="Workspace URL" value={dbHost}
          onChange={e => setDbHost(e.target.value)} placeholder="https://your-workspace.cloud.databricks.com"
          disabled={authStatus?.authMethod === 'oauth'} />
        <TextField fullWidth size="small" label="Access Token" type="password" value={dbToken}
          onChange={e => setDbToken(e.target.value)} placeholder="dapi..."
          disabled={authStatus?.authMethod === 'oauth'} />
        <TextField fullWidth size="small" label="SQL Warehouse ID" value={dbWarehouse}
          onChange={e => setDbWarehouse(e.target.value)}
          disabled={authStatus?.authMethod === 'oauth'} />
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>AWS (Optional)</Typography>
      <Stack spacing={1.5} sx={{ mb: 3 }}>
        <TextField fullWidth size="small" label="Access Key ID" value={awsAccess}
          onChange={e => setAwsAccess(e.target.value)} />
        <TextField fullWidth size="small" label="Secret Access Key" type="password" value={awsSecret}
          onChange={e => setAwsSecret(e.target.value)} />
        <TextField fullWidth size="small" label="Region" value={awsRegion}
          onChange={e => setAwsRegion(e.target.value)} placeholder="us-east-1" />
      </Stack>

      {saved && <Alert severity="success" sx={{ mb: 2 }}>Settings saved!</Alert>}

      <Stack direction="row" spacing={1}>
        <Chip label="Save" color="primary" onClick={handleSave} sx={{ fontWeight: 600 }} />
        <Chip label="Close" variant="outlined" onClick={onClose} />
      </Stack>
    </Drawer>
  );
}

export default function ChatPage() {
  const location = useLocation();
  const {
    conversations, activeConvoId, messages, setMessages,
    persistConversation, newConversation, switchConversation, deleteConversation,
  } = useConversations();

  const [input, setInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const [executingIdx, setExecutingIdx] = useState<number | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aiMode, setAiMode] = useState<string>('checking');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Check AI config on mount
  useEffect(() => {
    checkAIConfig()
      .then(config => setAiMode(config.mode))
      .catch(() => setAiMode('demo'));
  }, []);

  // Handle pre-filled question from navigation state
  useEffect(() => {
    const state = location.state as { question?: string } | null;
    if (state?.question) {
      setInput(state.question);
      // Clear the state to avoid re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Send question
  const handleSend = useCallback(async (overrideQuestion?: string) => {
    const q = (overrideQuestion || input).trim();
    if (!q || generating) return;
    if (!overrideQuestion) setInput('');

    const userMsg: Message = { role: 'user', content: q, timestamp: Date.now() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setGenerating(true);

    try {
      const conversationSummary = buildConversationSummary(messages);
      const history = messages.map(m => ({
        role: m.role,
        content: m.role === 'assistant' ? (m.explanation || m.content) : m.content,
      }));
      const result = await chatWithPrismAI(q, history, conversationSummary);
      const { sql, explanation, tokenUsage, type: responseType, results, mode } = result;
      if (tokenUsage) addTokenUsage(tokenUsage.inputTokens, tokenUsage.outputTokens, tokenUsage.model);

      const assistantMsg: Message = {
        role: 'assistant',
        content: explanation,
        sql: sql || undefined,
        explanation,
        results: results || undefined,
        timestamp: Date.now(),
        responseType,
        mode,
      };
      const finalMessages = [...updatedMessages, assistantMsg];
      setMessages(finalMessages);
      persistConversation(finalMessages);
    } catch (err: any) {
      const errorMsg: Message = { role: 'assistant', content: '', error: err.message, timestamp: Date.now() };
      const finalMessages = [...updatedMessages, errorMsg];
      setMessages(finalMessages);
      persistConversation(finalMessages);
    } finally {
      setGenerating(false);
    }
  }, [input, generating, messages, setMessages, persistConversation]);

  // Execute SQL
  const handleExecute = useCallback(async (idx: number) => {
    const msg = messages[idx];
    if (!msg?.sql) return;
    setExecutingIdx(idx);
    try {
      const results = await executeSQL(msg.sql);
      const updated = messages.map((m, i) => i === idx ? { ...m, results } : m);
      setMessages(updated);
      persistConversation(updated);
    } catch (err: any) {
      const updated = messages.map((m, i) => i === idx ? { ...m, error: err.message } : m);
      setMessages(updated);
      persistConversation(updated);
    } finally {
      setExecutingIdx(null);
    }
  }, [messages, setMessages, persistConversation]);

  return (
    <Box sx={{ display: 'flex', height: '100%' }}>
      <ConversationDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        conversations={conversations}
        activeConvoId={activeConvoId}
        onNew={newConversation}
        onSwitch={switchConversation}
        onDelete={deleteConversation}
      />

      <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <Paper sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Chat header */}
        <Box sx={{ px: 2, py: 1, display: 'flex', alignItems: 'center', gap: 1, borderBottom: 1, borderColor: 'divider' }}>
          <Tooltip title="Conversation History">
            <IconButton size="small" onClick={() => setHistoryOpen(true)}>
              <HistoryIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Tooltip>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, flex: 1 }}>
            {activeConvoId
              ? conversations.find(c => c.id === activeConvoId)?.title || 'DataPrism AI'
              : 'DataPrism AI'}
          </Typography>
          {aiMode === 'demo' && (
            <Chip label="Demo Mode" size="small" color="warning" variant="outlined" sx={{ fontSize: '0.65rem', height: 20 }} />
          )}
          {aiMode === 'ai' && (
            <Chip label="AI" size="small" color="success" variant="outlined" sx={{ fontSize: '0.65rem', height: 20 }} />
          )}
          {messages.length > 0 && (
            <Chip
              label={`${messages.filter(m => m.role === 'user').length} questions`}
              size="small" variant="outlined" sx={{ fontSize: '0.7rem' }}
            />
          )}
          <Tooltip title="New Conversation">
            <IconButton size="small" onClick={newConversation}>
              <AddIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settings">
            <IconButton size="small" onClick={() => setSettingsOpen(true)}>
              <SettingsIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Messages */}
        <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
          {messages.length === 0 && (
            <Box sx={{ textAlign: 'center', mt: 6 }}>
              <AutoAwesomeIcon sx={{ fontSize: 48, color: 'primary.main', opacity: 0.3, mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, opacity: 0.7 }}>
                Ask DataPrism AI
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.5, mb: 3, maxWidth: 400, mx: 'auto' }}>
                Ask questions about your data in natural language. Get SQL queries, analytics insights, and infrastructure information.
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}>
                {EXAMPLE_QUESTIONS.map(q => (
                  <Chip
                    key={q}
                    label={q}
                    variant="outlined"
                    size="small"
                    onClick={() => handleSend(q)}
                    sx={{
                      cursor: 'pointer',
                      fontSize: '0.78rem',
                      '&:hover': { bgcolor: 'action.hover', borderColor: 'primary.main' },
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}
          {messages.map((msg, idx) => (
            <MessageBubble
              key={idx}
              message={msg}
              isExecuting={executingIdx === idx}
              onExecuteSQL={() => handleExecute(idx)}
              canExecute={true}
            />
          ))}
          {generating && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 1 }}>
              <CircularProgress size={16} />
              <Typography variant="body2" color="text.secondary">Thinking...</Typography>
            </Box>
          )}
          <div ref={chatEndRef} />
        </Box>

        {/* Input */}
        <Divider />
        <Box sx={{ p: 1.5, display: 'flex', gap: 1 }}>
          <TextField
            fullWidth
            size="small"
            placeholder={messages.length > 0 ? 'Ask a follow-up question...' : 'Ask about your data, SQL, or infrastructure...'}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            disabled={generating}
            multiline
            minRows={8}
            maxRows={8}
          />
          <IconButton color="primary" onClick={() => handleSend()} disabled={!input.trim() || generating}>
            <SendIcon />
          </IconButton>
        </Box>
      </Paper>
    </Box>
  );
}
