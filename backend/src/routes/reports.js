import express from 'express';
import PDFDocument from 'pdfkit';
import { requireAuth } from '../middleware/auth.js';

export const router = express.Router();

router.get('/download', requireAuth, async (req, res) => {
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="medical_report.pdf"');
  doc.pipe(res);
  doc.fontSize(20).text('Little Lemon Healthcare - Medical Report', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Patient: ${req.user.name}`);
  doc.text(`Generated: ${new Date().toLocaleString()}`);
  doc.moveDown();
  doc.text('Summary:');
  doc.text('- This is a sample report for demonstration purposes.');
  doc.text('- Include appointment and diagnosis details here.');
  doc.end();
});

export default router;

