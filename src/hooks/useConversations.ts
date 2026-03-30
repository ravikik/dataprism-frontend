import { useState, useCallback, useEffect } from 'react';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  sql?: string;
  explanation?: string;
  results?: { columns: string[]; rows: string[][]; rowCount: number; truncated: boolean };
  error?: string;
  timestamp?: number;
  responseType?: 'sql' | 'infrastructure' | 'general';
  mode?: 'demo' | 'mock' | 'live';
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'dataprism-conversations';
const ACTIVE_KEY = 'dataprism-active-conversation';

function loadConversations(): Conversation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveConversations(convos: Conversation[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(convos));
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function deriveTitle(messages: Message[]): string {
  const first = messages.find(m => m.role === 'user');
  if (!first) return 'New Conversation';
  const text = first.content.slice(0, 50);
  return text.length < first.content.length ? text + '...' : text;
}

/** Build a compact summary of conversation context for the AI */
export function buildConversationSummary(messages: Message[]): string {
  if (messages.length === 0) return '';
  const parts: string[] = [];
  for (const msg of messages) {
    if (msg.role === 'user') {
      parts.push(`User asked: ${msg.content}`);
    } else {
      if (msg.sql) parts.push(`Generated SQL: ${msg.sql}`);
      if (msg.results) {
        parts.push(`Query returned ${msg.results.rowCount} row(s) with columns: ${msg.results.columns.join(', ')}`);
        const sampleRows = msg.results.rows.slice(0, 3);
        if (sampleRows.length > 0) {
          parts.push(`Sample results: ${sampleRows.map(r => r.join(' | ')).join('; ')}`);
        }
      }
      if (msg.responseType) parts.push(`Response type: ${msg.responseType}`);
      if (msg.error) parts.push(`Error encountered: ${msg.error}`);
    }
  }
  return parts.join('\n');
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>(() => loadConversations());
  const [activeConvoId, setActiveConvoId] = useState<string | null>(() => localStorage.getItem(ACTIVE_KEY));
  const [messages, setMessages] = useState<Message[]>([]);

  // Load active conversation on mount
  useEffect(() => {
    if (activeConvoId) {
      const convo = conversations.find(c => c.id === activeConvoId);
      if (convo) setMessages(convo.messages);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Persist conversations when messages change
  const persistConversation = useCallback((msgs: Message[]) => {
    setConversations(prev => {
      let updated: Conversation[];
      if (activeConvoId) {
        updated = prev.map(c =>
          c.id === activeConvoId
            ? { ...c, messages: msgs, title: deriveTitle(msgs), updatedAt: Date.now() }
            : c
        );
      } else if (msgs.length > 0) {
        const newId = generateId();
        const newConvo: Conversation = {
          id: newId,
          title: deriveTitle(msgs),
          messages: msgs,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        updated = [newConvo, ...prev];
        setActiveConvoId(newId);
        localStorage.setItem(ACTIVE_KEY, newId);
      } else {
        return prev;
      }
      saveConversations(updated);
      return updated;
    });
  }, [activeConvoId]);

  const newConversation = useCallback(() => {
    setMessages([]);
    setActiveConvoId(null);
    localStorage.removeItem(ACTIVE_KEY);
  }, []);

  const switchConversation = useCallback((convo: Conversation) => {
    setMessages(convo.messages);
    setActiveConvoId(convo.id);
    localStorage.setItem(ACTIVE_KEY, convo.id);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => {
      const updated = prev.filter(c => c.id !== id);
      saveConversations(updated);
      return updated;
    });
    if (activeConvoId === id) {
      setMessages([]);
      setActiveConvoId(null);
      localStorage.removeItem(ACTIVE_KEY);
    }
  }, [activeConvoId]);

  return {
    conversations,
    activeConvoId,
    messages,
    setMessages,
    persistConversation,
    newConversation,
    switchConversation,
    deleteConversation,
  };
}
