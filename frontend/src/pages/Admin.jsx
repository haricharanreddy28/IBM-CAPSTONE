import React, { useEffect, useState } from 'react';
import { Box, Typography, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

export default function Admin() {
  const { token, user } = useAuth();
  const [users, setUsers] = useState([]);
  const [screens, setScreens] = useState([]);

  useEffect(() => {
    async function load() {
      const [{ data: users }, { data: screens }] = await Promise.all([
        axios.get('/api/users', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/screenshots', { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      setUsers(users);
      setScreens(screens);
    }
    if (token && user?.role === 'admin') load();
  }, [token, user]);

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Admin Dashboard</Typography>
      <Typography variant="h6" sx={{ mt: 2 }}>Users</Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Role</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((u) => (
            <TableRow key={u._id}>
              <TableCell>{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Typography variant="h6" sx={{ mt: 4 }}>Submissions (Screenshots)</Typography>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {screens.map((s) => (
          <img key={s.name} src={s.url} alt={s.name} style={{ width: 180, borderRadius: 8 }} />
        ))}
      </Box>
    </Box>
  );
}

