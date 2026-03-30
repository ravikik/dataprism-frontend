import { getCredentialHeaders } from './credentials';

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
  model: string;
}

export interface ChatResponse {
  type: 'sql' | 'infrastructure' | 'governance' | 'general';
  explanation: string;
  sql: string;
  results?: {
    columns: string[];
    rows: string[][];
    rowCount: number;
    truncated: boolean;
  };
  tokenUsage?: TokenUsage;
  mode?: 'demo' | 'mock' | 'live';
}

export async function chatWithPrismAI(
  question: string,
  history: { role: 'user' | 'assistant'; content: string }[],
  conversationSummary?: string,
): Promise<ChatResponse> {
  const headers = getCredentialHeaders();

  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    credentials: 'include', // Include session cookies
    body: JSON.stringify({ question, history, conversationSummary }),
  });

  if (!res.ok) {
    const d = await res.json();
    throw new Error(d.error || 'Chat request failed');
  }
  return await res.json();
}

export async function executeSQL(sql: string): Promise<{
  columns: string[];
  rows: string[][];
  rowCount: number;
  truncated: boolean;
}> {
  const headers = getCredentialHeaders();

  const res = await fetch('/api/chat/execute-sql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    credentials: 'include', // Include session cookies
    body: JSON.stringify({ sql }),
  });

  if (!res.ok) {
    const d = await res.json();
    throw new Error(d.error || 'Failed to execute SQL');
  }
  return await res.json();
}

export async function checkAIConfig(): Promise<{ serverKeyConfigured: boolean; mode: string }> {
  const res = await fetch('/api/ai/config');
  return res.json();
}

// ── OAuth Authentication ──────────────────────────────────────────

export interface AuthStatus {
  authenticated: boolean;
  authMethod: 'oauth' | 'pat' | 'none';
  user?: {
    username: string;
    displayName?: string;
    email?: string;
  };
}

export interface OAuthConfig {
  oauthEnabled: boolean;
  oauthHost?: string;
}

export async function getAuthStatus(): Promise<AuthStatus> {
  const res = await fetch('/api/auth/status', { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to get auth status');
  return res.json();
}

export async function getOAuthConfig(): Promise<OAuthConfig> {
  const res = await fetch('/api/auth/config');
  if (!res.ok) throw new Error('Failed to get OAuth config');
  return res.json();
}

export async function initiateOAuthLogin(): Promise<{ authUrl: string }> {
  const res = await fetch('/api/auth/login', { credentials: 'include' });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to initiate OAuth login');
  }
  return res.json();
}

export async function handleOAuthCallback(code: string, state: string): Promise<AuthStatus> {
  const res = await fetch(`/api/auth/callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`, {
    credentials: 'include',
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'OAuth authentication failed');
  }
  return res.json();
}

export async function logout(): Promise<void> {
  const res = await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Logout failed');
}
