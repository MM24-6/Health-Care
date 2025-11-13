const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protect, admin } = require('../middleware/authMiddleware');

// POST /api/messages - submit contact
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;
  try {
    const msg = await Message.create({ name, email, subject, message });
    res.status(201).json(msg);
  } catch (err) {
    res.status(400).json({ message: 'Invalid message data' });
  }
});

// GET /api/messages - admin only
router.get('/', protect, admin, async (req, res) => {
  try {
    const msgs = await Message.find().sort({ createdAt: -1 });
    res.json(msgs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
