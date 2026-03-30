import { useState, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { createAppTheme } from './theme';
import AppShell from './components/layout/AppShell';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import DocsPage from './pages/DocsPage';
import ComparisonPage from './pages/ComparisonPage';
import GovernancePage from './pages/GovernancePage';
import DemoPage from './pages/DemoPage';
import OAuthCallbackPage from './pages/OAuthCallbackPage';
import AzureADSSOPage from './pages/AzureADSSOPage';
import MCPPage from './pages/MCPPage';
import CachingStrategyPage from './pages/CachingStrategyPage';
import PipelineHealthPage from './pages/PipelineHealthPage';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const theme = useMemo(() => createAppTheme(darkMode), [darkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppShell darkMode={darkMode} onToggleDarkMode={() => setDarkMode(prev => !prev)}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/governance" element={<GovernancePage />} />
            <Route path="/pipelines" element={<PipelineHealthPage />} />
            <Route path="/demo" element={<DemoPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/docs/comparison" element={<ComparisonPage />} />
            <Route path="/docs/azure-ad-sso" element={<AzureADSSOPage />} />
            <Route path="/docs/mcp" element={<MCPPage />} />
            <Route path="/docs/caching" element={<CachingStrategyPage />} />
            <Route path="/auth/callback" element={<OAuthCallbackPage />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </ThemeProvider>
  );
}
