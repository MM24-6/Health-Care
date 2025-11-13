const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const { protect, admin } = require('../middleware/authMiddleware');

// POST /api/appointments - create appointment
router.post('/', async (req, res) => {
  const { patientName, email, service, date, message } = req.body;
  try {
    const appt = await Appointment.create({ patientName, email, service, date, message });
    res.status(201).json(appt);
  } catch (err) {
    res.status(400).json({ message: 'Invalid appointment data' });
  }
});

// GET /api/appointments - admin only
router.get('/', protect, admin, async (req, res) => {
  try {
    const appts = await Appointment.find().sort({ createdAt: -1 });
    res.json(appts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
