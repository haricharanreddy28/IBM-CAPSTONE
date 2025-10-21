import React, { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Grid, Typography } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { format } from 'date-fns';

export default function Appointments() {
  const { token } = useAuth();
  const [appts, setAppts] = useState([]);

  async function load() {
    const { data } = await axios.get('/api/appointments', { headers: { Authorization: `Bearer ${token}` } });
    setAppts(data);
  }

  useEffect(() => {
    if (token) load();
  }, [token]);

  async function cancel(id) {
    await axios.delete(`/api/appointments/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    load();
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>My Appointments</Typography>
      <Grid container spacing={2}>
        {appts.map((a) => (
          <Grid item xs={12} md={6} key={a._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{a.doctorId?.name}</Typography>
                <Typography>Specialty: {a.doctorId?.specialty}</Typography>
                <Typography>Status: {a.status}{a.isInstant ? ' (Instant)' : ''}</Typography>
                {a.when && <Typography>When: {format(new Date(a.when), 'PPpp')}</Typography>}
                {a.status === 'booked' && (
                  <Button sx={{ mt: 1 }} variant="outlined" onClick={() => cancel(a._id)}>Cancel</Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

