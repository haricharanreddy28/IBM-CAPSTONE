import express from 'express';
import { body, validationResult } from 'express-validator';
import { Appointment } from '../models/Appointment.js';
import { requireAuth } from '../middleware/auth.js';

export const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { patientId: req.user.id };
  const appts = await Appointment.find(filter).populate('doctorId').sort('-when');
  res.json(appts);
});

router.post(
  '/',
  requireAuth,
  [body('doctorId').notEmpty(), body('when').optional().isISO8601(), body('isInstant').optional().isBoolean()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { doctorId, when, isInstant = false } = req.body;
    if (!isInstant) {
      const date = new Date(when);
      if (isNaN(date.getTime()) || date <= new Date()) {
        return res.status(400).json({ message: 'Appointment must be in the future' });
      }
    }
    const appt = await Appointment.create({ patientId: req.user.id, doctorId, when: isInstant ? undefined : when, isInstant });
    res.status(201).json(appt);
  }
);

router.delete('/:id', requireAuth, async (req, res) => {
  const appt = await Appointment.findById(req.params.id);
  if (!appt) return res.status(404).json({ message: 'Not found' });
  if (String(appt.patientId) !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  appt.status = 'cancelled';
  await appt.save();
  res.json({ message: 'Cancelled' });
});

export default router;

