import express from 'express';
import { body, validationResult } from 'express-validator';
import { User } from '../models/User.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

export const router = express.Router();

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id).select('-passwordHash');
  res.json(user);
});

router.put(
  '/me',
  requireAuth,
  [body('name').optional().isLength({ min: 2 }), body('email').optional().isEmail()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const updates = { name: req.body.name, email: req.body.email };
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-passwordHash');
    res.json(user);
  }
);

router.get('/', requireAuth, requireRole(['admin']), async (req, res) => {
  const users = await User.find().select('-passwordHash');
  res.json(users);
});

export default router;

