import React from 'react';
import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Account</Typography>

      {user ? (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="subtitle1">Logged in as</Typography>
            <Typography>Name: {user.name}</Typography>
            <Typography>Email: {user.email}</Typography>
            <Typography>Role: {user.role}</Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button variant="contained" onClick={() => navigate('/profile')}>Edit Profile</Button>
              <Button variant="outlined" color="error" onClick={() => { logout(); navigate('/'); }}>Logout</Button>
            </Stack>
          </CardContent>
        </Card>
      ) : (
        <Typography sx={{ mb: 2 }}>You are not logged in.</Typography>
      )}

      <Card>
        <CardContent>
          <Typography variant="subtitle1" gutterBottom>Demo Login Details</Typography>
          <Typography>Admin: admin@littlelemon.health / Password123</Typography>
          <Typography>Patient: pat@example.com / Password123</Typography>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button variant="outlined" onClick={() => navigate('/login')}>Go to Login</Button>
            <Button variant="text" onClick={() => navigate('/signup')}>Create Account</Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

