const express = require('express');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();


router.get('/', authMiddleware, async (req, res) => {
  try {
    const faculties = await User.find({ role: 'faculty' }).select('name department');
    res.json(faculties);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;