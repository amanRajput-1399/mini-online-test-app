const express = require('express');
const auth = require('../middleware/auth');
const Question = require('../models/Question');
const Result = require('../models/Result');
const router = express.Router();

router.get('/questions', auth, async (req, res) => {
  try {
    const questions = await Question.aggregate([{ $sample: { size: 10 } }]);
    const sanitized = questions.map(({ _id, questionText, options }) => ({
      _id,
      questionText,
      options,
    }));
    res.json(sanitized);
  } catch (err) {
    res.status(500).json({ message: 'Questions load nahi ho paye' });
  }
});

router.post('/submit', auth, async (req, res) => {
  try {
    const { answers } = req.body;
    const questionIds = Object.keys(answers);
    const questions = await Question.find({ _id: { $in: questionIds } });

    let score = 0;
    const details = questions.map((q) => {
      const selected = answers[q._id.toString()] ?? -1;
      const isCorrect = selected === q.correctOptionIndex;
      if (isCorrect) score++;

      return {
        questionText: q.questionText,
        options: q.options,
        selectedOptionIndex: selected,
        correctOptionIndex: q.correctOptionIndex,
        isCorrect,
      };
    });

    const result = new Result({
      userId: req.user.id,
      score,
      totalQuestions: questions.length,
      details,
    });

    await result.save();
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Test submit karne mein error aaya' });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const history = await Result.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'History fetch nahi ho payi' });
  }
});

router.post('/questions', auth, async (req, res) => {
  try {
    const { questionText, options, correctOptionIndex } = req.body;
    if (!questionText || options.length !== 4) {
      return res.status(400).json({ message: 'Question aur 4 options zaroori hain' });
    }
    const newQuestion = new Question({ questionText, options, correctOptionIndex });
    await newQuestion.save();
    res.status(201).json(newQuestion);
  } catch (err) {
    res.status(500).json({ message: 'Question add nahi ho paya' });
  }
});

module.exports = router;