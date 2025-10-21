import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    bio: { type: String },
  },
  { timestamps: true }
);

export const Doctor = mongoose.model('Doctor', doctorSchema);

