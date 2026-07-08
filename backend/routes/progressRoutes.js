const express = require('express');
const router = express.Router();
const { getProgress, updateProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

// Secure progress routes using the protect middleware
router.get('/', protect, getProgress);
router.post('/', protect, updateProgress);

module.exports = router;
