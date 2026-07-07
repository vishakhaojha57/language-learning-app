const express = require('express');
const router = express.Router();
const { getQuizByLesson, submitQuiz } = require('../controllers/quizController');

// Clean mapping of endpoints based on the API Agreement
router.get('/:lessonId', getQuizByLesson);
router.post('/submit', submitQuiz);

module.exports = router;
