import React, { useMemo, useState } from 'react';
import { Box, Button, MenuItem, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const [form, setForm] = useState({ role: 'patient', name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({ name: '', email: '', password: '' });

  function validate(fields) {
    const next = { name: '', email: '', password: '' };
    if (!fields.name || fields.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
    if (!fields.email) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = 'Invalid email';
    if (!fields.password) next.password = 'Password is required';
    else if (fields.password.length < 6) next.password = 'Min 6 characters';
    return next;
  }

  const formInvalid = useMemo(() => {
    const v = validate(form);
    return Boolean(v.name || v.email || v.password);
  }, [form]);
  const navigate = useNavigate();
  const { login } = useAuth();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    const v = validate(form);
    setFieldErrors(v);
    if (v.name || v.email || v.password) return;
    try {
      const { data } = await axios.post('/api/auth/signup', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      const data = err.response?.data;
      const validation = Array.isArray(data?.errors)
        ? data.errors.map((e) => e.msg).join(', ')
        : null;
      setError(data?.message || validation || 'Failed to sign up');
    }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ maxWidth: 420 }}>
      <Typography variant="h5" gutterBottom>Sign Up</Typography>
      <TextField select fullWidth label="Role" margin="normal" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
        <MenuItem value="patient">Patient</MenuItem>
        <MenuItem value="doctor">Doctor</MenuItem>
      </TextField>
      <TextField fullWidth label="Name" margin="normal" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={Boolean(fieldErrors.name)} helperText={fieldErrors.name} />
      <TextField fullWidth label="Email" type="email" margin="normal" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={Boolean(fieldErrors.email)} helperText={fieldErrors.email} />
      <TextField fullWidth label="Password" type="password" margin="normal" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={Boolean(fieldErrors.password)} helperText={fieldErrors.password} />
      {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
      <Button type="submit" variant="contained" sx={{ mt: 2 }} disabled={formInvalid}>Create account</Button>
    </Box>
  );
}

