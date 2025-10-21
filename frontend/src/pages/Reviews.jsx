import React, { useEffect, useState } from 'react';
import { Box, Button, Rating, Stack, TextField, Typography, Card, CardContent } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

export default function Reviews() {
  const { token } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  async function load() {
    const { data } = await axios.get('/api/reviews');
    setReviews(data);
  }

  useEffect(() => { load(); }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const { data } = await axios.post('/api/reviews', { feedback, rating }, { headers: { Authorization: `Bearer ${token}` } });
    setSubmitted(true);
    setFeedback('');
    setRating(5);
    load();
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Reviews</Typography>
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <TextField fullWidth placeholder="Share your feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
        <Rating value={rating} onChange={(e, v) => setRating(v)} />
        <Button variant="contained" onClick={onSubmit} disabled={!token || submitted}>Submit</Button>
      </Stack>
      <Stack spacing={2}>
        {reviews.map((r) => (
          <Card key={r._id}>
            <CardContent>
              <Typography variant="subtitle1">{r.userId?.name}</Typography>
              <Rating value={r.rating} readOnly size="small" />
              <Typography sx={{ mt: 1 }}>{r.feedback}</Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}

