import express from 'express';
import { body, validationResult } from 'express-validator';
import { Review } from '../models/Review.js';
import { requireAuth } from '../middleware/auth.js';

export const router = express.Router();

router.get('/', async (req, res) => {
  const reviews = await Review.find().populate('userId', 'name').sort('-createdAt');
  res.json(reviews);
});

router.post('/', requireAuth, [body('feedback').notEmpty(), body('rating').isInt({ min: 1, max: 5 })], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const existing = await Review.findOne({ userId: req.user.id });
  if (existing) return res.status(400).json({ message: 'You already submitted a review' });
  const review = await Review.create({ userId: req.user.id, feedback: req.body.feedback, rating: req.body.rating });
  res.status(201).json(review);
});

export default router;

