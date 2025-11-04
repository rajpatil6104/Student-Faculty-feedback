const express = require('express');
const Feedback = require('../models/Feedback');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ msg: 'Access denied: Not a student' });
  }

  const { faculty, subject, rating1, rating2, rating3, comment } = req.body;

  try {
    const newFeedback = new Feedback({
      student: req.user.id, 
      faculty,
      subject,
      rating1,
      rating2,
      rating3,
      comment,
    });

    const feedback = await newFeedback.save();
    res.status(201).json(feedback);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});


router.get('/my-feedback', authMiddleware, async (req, res) => {
  if (req.user.role !== 'faculty') {
    return res.status(403).json({ msg: 'Access denied: Not a faculty member' });
  }

  try {
    const feedbacks = await Feedback.find({ faculty: req.user.id })
                                    .populate('student', 'name'); // Show student name
    
    if (!feedbacks) {
      return res.status(404).json({ msg: 'No feedback found for you' });
    }
    res.json(feedbacks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;