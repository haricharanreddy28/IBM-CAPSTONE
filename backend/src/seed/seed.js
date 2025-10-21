import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Doctor } from '../models/Doctor.js';
import { Appointment } from '../models/Appointment.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/little_lemon_healthcare';

async function run() {
  await mongoose.connect(MONGO_URI);
  await Promise.all([User.deleteMany({}), Doctor.deleteMany({}), Appointment.deleteMany({})]);

  const admin = await User.create({ role: 'admin', name: 'Admin', email: 'admin@littlelemon.health', passwordHash: await User.hashPassword('Password123') });
  const patient = await User.create({ role: 'patient', name: 'Pat Doe', email: 'pat@example.com', passwordHash: await User.hashPassword('Password123') });

  const doctors = await Doctor.insertMany([
    { name: 'Dr. Alice Smith', specialty: 'Cardiology', bio: 'Heart specialist with 10 years of experience' },
    { name: 'Dr. Bob Lee', specialty: 'Dermatology', bio: 'Skin care expert' },
    { name: 'Dr. Carol Johnson', specialty: 'Pediatrics', bio: 'Child health specialist' },
  ]);

  await Appointment.create({ patientId: patient._id, doctorId: doctors[0]._id, when: new Date(Date.now() + 86400000) });

  console.log('Seed completed');
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

