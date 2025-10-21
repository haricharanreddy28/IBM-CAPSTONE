import React, { useEffect, useState } from 'react';
import { Alert, Stack } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

export default function Notifications() {
  const { token } = useAuth();
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    async function load() {
      const { data } = await axios.get('/api/appointments', { headers: { Authorization: `Bearer ${token}` } });
      const list = data.filter((a) => a.status === 'booked' && a.when && new Date(a.when) > new Date());
      setUpcoming(list.slice(0, 3));
    }
    if (token) load();
  }, [token]);

  if (!upcoming.length) return null;
  return (
    <Stack spacing={1} sx={{ mb: 2 }}>
      {upcoming.map((a) => (
        <Alert key={a._id} severity="info">Upcoming appointment with {a.doctorId?.name} on {new Date(a.when).toLocaleString()}</Alert>
      ))}
    </Stack>
  );
}

