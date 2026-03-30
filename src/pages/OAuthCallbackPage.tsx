import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Box, CircularProgress, Typography, Alert, Paper } from '@mui/material';
import { handleOAuthCallback } from '../services/api';

export default function OAuthCallbackPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const errorParam = searchParams.get('error');

    if (errorParam) {
      setError(`Authentication failed: ${errorParam}`);
      setTimeout(() => navigate('/chat'), 3000);
      return;
    }

    if (!code || !state) {
      setError('Missing authentication parameters');
      setTimeout(() => navigate('/chat'), 3000);
      return;
    }

    // Complete OAuth flow
    handleOAuthCallback(code, state)
      .then(() => {
        // Success - redirect to chat
        navigate('/chat');
      })
      .catch((err) => {
        setError(err.message);
        setTimeout(() => navigate('/chat'), 3000);
      });
  }, [searchParams, navigate]);

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 4,
          maxWidth: 400,
          textAlign: 'center',
        }}
      >
        {error ? (
          <>
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Redirecting to chat...
            </Typography>
          </>
        ) : (
          <>
            <CircularProgress sx={{ mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>
              Completing authentication...
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Please wait while we verify your credentials.
            </Typography>
          </>
        )}
      </Paper>
    </Box>
  );
}
