const Progress = require('../models/Progress');
const Lesson = require('../models/Lesson');
const User = require('../models/User');

// Helper to calculate overall progress percentage
const calculateOverallProgress = async (userId) => {
  try {
    const totalLessons = await Lesson.countDocuments();
    const completedLessons = await Progress.countDocuments({
      user: userId,
      isCompleted: true,
    });
    return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  } catch (error) {
    console.error('Error calculating progress percentage:', error);
    return 0;
  }
};

// @desc    Get user progress details and overall percentage
// @route   GET /api/progress
// @access  Private (or Fallback to public if userId header provided)
const getProgress = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all progress records for this user
    const progressRecords = await Progress.find({ user: userId }).populate('lesson');

    // Calculate overall progress percentage
    const overallProgressPercentage = await calculateOverallProgress(userId);

    return res.status(200).json({
      success: true,
      overallProgressPercentage,
      count: progressRecords.length,
      data: progressRecords,
    });
  } catch (error) {
    console.error('Error in getProgress:', error);
    return res.status(500).json({
      success: false,
      message: 'Server Error: Unable to fetch progress',
      error: error.message,
    });
  }
};

// @desc    Save/track progress directly for a lesson
// @route   POST /api/progress
// @access  Private (or Fallback to public if userId header provided)
const updateProgress = async (req, res) => {
  try {
    const userId = req.user._id;
    const { lessonId, score, isCompleted } = req.body;

    if (!lessonId) {
      return res.status(400).json({
        success: false,
        message: 'Lesson ID is required',
      });
    }

    // Verify if lesson exists
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: `Lesson not found with id ${lessonId}`,
      });
    }

    // Determine completion status
    // If explicitly provided, use that; otherwise, if score >= 60, mark as true. Default to false.
    let resolvedIsCompleted = false;
    if (isCompleted !== undefined) {
      resolvedIsCompleted = !!isCompleted;
    } else if (score !== undefined) {
      resolvedIsCompleted = score >= 60;
    }

    // Find existing progress or initialize a new one
    let progress = await Progress.findOne({ user: userId, lesson: lessonId });

    if (progress) {
      // Keep maximum score achieved
      if (score !== undefined && score > progress.score) {
        progress.score = score;
      }
      // Once completed, preserve completed status
      progress.isCompleted = progress.isCompleted || resolvedIsCompleted;
      progress.completedAt = new Date();
      await progress.save();
    } else {
      progress = await Progress.create({
        user: userId,
        lesson: lessonId,
        score: score || 0,
        isCompleted: resolvedIsCompleted,
        completedAt: new Date(),
      });
    }

    // Calculate new overall progress percentage
    const overallProgressPercentage = await calculateOverallProgress(userId);

    return res.status(200).json({
      success: true,
      message: 'Progress tracked successfully',
      overallProgressPercentage,
      data: progress,
    });
  } catch (error) {
    console.error('Error in updateProgress:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Lesson ID format',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server Error: Unable to save progress',
      error: error.message,
    });
  }
};

module.exports = {
  getProgress,
  updateProgress,
};
