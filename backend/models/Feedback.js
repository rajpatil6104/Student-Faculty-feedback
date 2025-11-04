const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true,
  },
  subject: { type: String, required: true },
  rating1: { type: Number, min: 1, max: 5, required: true }, // e.g., "Clarity"
  rating2: { type: Number, min: 1, max: 5, required: true }, // e.g., "Punctuality"
  rating3: { type: Number, min: 1, max: 5, required: true }, // e.g., "Subject Knowledge"
  comment: { type: String, default: '' },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Feedback', FeedbackSchema);