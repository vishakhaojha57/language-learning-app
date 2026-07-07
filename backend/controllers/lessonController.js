const Lesson = require('../models/Lesson');

// @desc    Get all lessons with optional language query filter
// @route   GET /api/lessons
// @access  Public
const getLessons = async (req, res) => {
  try {
    const { language } = req.query;
    const filter = {};

    if (language) {
      // Case-insensitive regex match for language (e.g., "french", "French", "FRENCH")
      const languageRegex = new RegExp(`^${language.trim()}$`, 'i');
      const validLanguages = ['French', 'German'];
      const matched = validLanguages.find(lang => languageRegex.test(lang));

      if (!matched) {
        return res.status(400).json({
          success: false,
          message: 'Invalid language filter. Must be "french" or "german"'
        });
      }

      filter.language = { $regex: languageRegex };
    }

    // Sort by language (secondary) then by order within the language (primary)
    const lessons = await Lesson.find(filter).sort({ language: 1, order: 1 });

    return res.status(200).json({
      success: true,
      count: lessons.length,
      data: lessons
    });
  } catch (error) {
    console.error('Error fetching lessons:', error);
    return res.status(500).json({
      success: false,
      message: 'Server Error: Unable to fetch lessons',
      error: error.message
    });
  }
};

// @desc    Get single lesson by ID
// @route   GET /api/lessons/:id
// @access  Public
const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: `Lesson not found with id ${req.params.id}`
      });
    }

    return res.status(200).json({
      success: true,
      data: lesson
    });
  } catch (error) {
    console.error(`Error fetching lesson ${req.params.id}:`, error);
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid lesson ID format'
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server Error: Unable to fetch lesson details',
      error: error.message
    });
  }
};

module.exports = {
  getLessons,
  getLessonById
};
