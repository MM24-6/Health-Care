const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  email: { type: String, required: true },
  service: { type: String, required: true },
  date: { type: Date, required: true },
  message: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
