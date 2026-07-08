const express = require('express');
const router = express.Router();
const { getQuizByLesson, submitQuiz } = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

// Clean mapping of endpoints based on the API Agreement
router.get('/:lessonId', getQuizByLesson);
router.post('/submit', protect, submitQuiz);

module.exports = router;
