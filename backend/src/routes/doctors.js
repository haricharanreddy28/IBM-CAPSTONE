import express from 'express';
import { body, validationResult } from 'express-validator';
import { Doctor } from '../models/Doctor.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

export const router = express.Router();

router.get('/', async (req, res) => {
  const { q } = req.query;
  const filter = q ? { $or: [{ name: new RegExp(q, 'i') }, { specialty: new RegExp(q, 'i') }] } : {};
  const doctors = await Doctor.find(filter).sort('name');
  res.json(doctors);
});

router.post('/', requireAuth, requireRole(['admin']), [body('name').notEmpty(), body('specialty').notEmpty()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const doctor = await Doctor.create(req.body);
  res.status(201).json(doctor);
});

export default router;

