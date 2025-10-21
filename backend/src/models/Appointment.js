import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    when: { type: Date },
    status: { type: String, enum: ['booked', 'cancelled'], default: 'booked' },
    isInstant: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Appointment = mongoose.model('Appointment', appointmentSchema);

