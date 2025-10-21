import React, { useEffect, useState } from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

export default function Screenshots() {
  const { token } = useAuth();
  const [files, setFiles] = useState([]);

  async function load() {
    const { data } = await axios.get('/api/screenshots', { headers: { Authorization: `Bearer ${token}` } });
    setFiles(data);
  }

  useEffect(() => { if (token) load(); }, [token]);

  async function onUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('image', file);
    await axios.post('/api/screenshots', form, { headers: { Authorization: `Bearer ${token}` } });
    load();
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Screenshots</Typography>
      <Button variant="contained" component="label" disabled={!token} sx={{ mb: 2 }}>
        Upload Image
        <input hidden type="file" accept="image/*" onChange={onUpload} />
      </Button>
      <Grid container spacing={2}>
        {files.map((f) => (
          <Grid item xs={6} md={3} key={f.name}>
            <img src={f.url} alt={f.name} style={{ width: '100%', borderRadius: 8 }} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

