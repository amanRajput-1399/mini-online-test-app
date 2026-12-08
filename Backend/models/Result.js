const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  details: [
    {
      questionText: String,
      options: [String],
      selectedOptionIndex: Number,
      correctOptionIndex: Number,
      isCorrect: Boolean,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Result', resultSchema);