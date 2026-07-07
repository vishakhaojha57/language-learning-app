const express = require('express');
const router = express.Router();
const { getLessons, getLessonById } = require('../controllers/lessonController');

// Clean mapping of endpoints based on the API Agreement
router.get('/', getLessons);
router.get('/:id', getLessonById);

module.exports = router;
