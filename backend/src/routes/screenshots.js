import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { requireAuth } from '../middleware/auth.js';

const uploadsDir = 'uploads/screenshots';
fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9-_]/g, '_');
    cb(null, `${Date.now()}_${base}${ext}`);
  },
});

const upload = multer({ storage });

export const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const files = fs.readdirSync(uploadsDir).map((name) => ({ name, url: `/uploads/screenshots/${name}` }));
  res.json(files);
});

router.post('/', requireAuth, upload.single('image'), async (req, res) => {
  res.status(201).json({ name: req.file.filename, url: `/uploads/screenshots/${req.file.filename}` });
});

export default router;

