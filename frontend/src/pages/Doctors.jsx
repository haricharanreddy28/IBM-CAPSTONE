import React, { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Grid, TextField, Typography, Stack } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Doctors() {
  const [q, setQ] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [when, setWhen] = useState('');
  const { token, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data } = await axios.get('/api/doctors', { params: { q } });
    setDoctors(data);
  }

  async function book(doctorId, isInstant) {
    if (!token) return navigate('/login');
    await axios.post('/api/appointments', { doctorId, when: when || undefined, isInstant }, { headers: { Authorization: `Bearer ${token}` } });
    navigate('/appointments');
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Find Doctors</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
        <TextField fullWidth placeholder="Search by name or specialty" value={q} onChange={(e) => setQ(e.target.value)} />
        <Button variant="outlined" onClick={load}>Search</Button>
        <TextField type="datetime-local" label="When (optional)" InputLabelProps={{ shrink: true }} value={when} onChange={(e) => setWhen(e.target.value)} />
      </Stack>
      <Grid container spacing={2}>
        {doctors.map((d) => (
          <Grid item xs={12} md={6} lg={4} key={d._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{d.name}</Typography>
                <Typography variant="body2" color="text.secondary">{d.specialty}</Typography>
                <Typography sx={{ my: 1 }}>{d.bio}</Typography>
                <Stack direction="row" spacing={2}>
                  <Button variant="contained" onClick={() => book(d._id, false)}>Book</Button>
                  <Button variant="outlined" onClick={() => book(d._id, true)}>Instant Book</Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

