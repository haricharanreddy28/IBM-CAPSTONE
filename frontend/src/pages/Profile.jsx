import React, { useEffect, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { token } = useAuth();
  const [form, setForm] = useState({ name: '', email: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    async function load() {
      const { data } = await axios.get('/api/users/me', { headers: { Authorization: `Bearer ${token}` } });
      setForm({ name: data.name, email: data.email });
    }
    if (token) load();
  }, [token]);

  async function onSave(e) {
    e.preventDefault();
    setMsg('');
    const { data } = await axios.put('/api/users/me', form, { headers: { Authorization: `Bearer ${token}` } });
    setForm({ name: data.name, email: data.email });
    setMsg('Saved');
  }

  return (
    <Box component="form" onSubmit={onSave} sx={{ maxWidth: 480 }}>
      <Typography variant="h5" gutterBottom>My Profile</Typography>
      <TextField fullWidth label="Name" margin="normal" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <TextField fullWidth label="Email" type="email" margin="normal" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      {msg && <Typography color="success.main">{msg}</Typography>}
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>Save</Button>
    </Box>
  );
}

