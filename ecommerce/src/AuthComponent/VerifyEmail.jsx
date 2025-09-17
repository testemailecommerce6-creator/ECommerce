import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import axios from 'axios';
import { useSearchParams } from 'react-dom'

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Verifying...');

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setStatus('Invalid verification link.');
      return;
    }

    axios.get(`http://localhost:3000/api/auth/verify-email?token=${token}`)
      .then(res => {
        setStatus(res.data || 'Email verified successfully!');
      })
      .catch(err => {
        setStatus(err.response?.data || 'Verification failed.');
      });
  }, [searchParams]);

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 5, textAlign: 'center' }}>
      <Typography variant="h5">Email Verification</Typography>
      <Box mt={3}>
        {status === 'Verifying...' ? <CircularProgress /> : <Typography>{status}</Typography>}
      </Box>
    </Box>
  );
}
