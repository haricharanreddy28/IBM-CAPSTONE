import React, { useState } from 'react';
import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Logout() {
  const { user, logout } = useAuth();
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setDone(true);
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Logout</Typography>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography>{user ? `You are logged in as ${user.email}` : 'You are not logged in.'}</Typography>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button variant="contained" color="error" onClick={handleLogout}>Logout</Button>
            <Button variant="outlined" onClick={() => navigate('/login')}>Go to Login</Button>
          </Stack>
          {done && <Typography sx={{ mt: 2 }} color="success.main">You have been logged out.</Typography>}
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="subtitle1" gutterBottom>Demo Login Details</Typography>
          <Typography>Admin: admin@littlelemon.health / Password123</Typography>
          <Typography>Patient: pat@example.com / Password123</Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

