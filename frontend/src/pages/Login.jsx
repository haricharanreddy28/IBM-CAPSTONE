import React, { useMemo, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' });

  function validate(fields) {
    const next = { email: '', password: '' };
    if (!fields.email) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = 'Invalid email';
    if (!fields.password) next.password = 'Password is required';
    else if (fields.password.length < 6) next.password = 'Min 6 characters';
    return next;
  }

  const formInvalid = useMemo(() => {
    const v = validate(form);
    return Boolean(v.email || v.password);
  }, [form]);
  const navigate = useNavigate();
  const { login } = useAuth();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    const v = validate(form);
    setFieldErrors(v);
    if (v.email || v.password) return;
    try {
      const { data } = await axios.post('/api/auth/login', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      const data = err.response?.data;
      const validation = Array.isArray(data?.errors) ? data.errors.map((e) => e.msg).join(', ') : null;
      setError(data?.message || validation || 'Failed to login');
    }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ maxWidth: 420 }}>
      <Typography variant="h5" gutterBottom>Login</Typography>
      <TextField fullWidth label="Email" type="email" margin="normal" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={Boolean(fieldErrors.email)} helperText={fieldErrors.email} />
      <TextField fullWidth label="Password" type="password" margin="normal" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={Boolean(fieldErrors.password)} helperText={fieldErrors.password} />
      {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
      <Button type="submit" variant="contained" sx={{ mt: 2 }} disabled={formInvalid}>Login</Button>
    </Box>
  );
}

