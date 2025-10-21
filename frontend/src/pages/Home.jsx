import React from 'react';
import { Typography, Box } from '@mui/material';

export default function Home() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome to Little Lemon Healthcare
      </Typography>
      <Typography>
        Book appointments, manage your profile, download reports, and share feedback.
      </Typography>
    </Box>
  );
}

