const Quiz = require('../models/Quiz');
const Lesson = require('../models/Lesson');
const Progress = require('../models/Progress');
const User = require('../models/User');

// @desc    Get quiz questions for a specific lesson
// @route   GET /api/quiz/:lessonId
// @access  Public
const getQuizByLesson = async (req, res) => {
  try {
    const { lessonId } = req.params;

    // Check if the lesson exists
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: `Lesson not found with id ${lessonId}`
      });
    }

    const questions = await Quiz.find({ lesson: lessonId });

    return res.status(200).json({
      success: true,
      count: questions.length,
      data: questions
    });
  } catch (error) {
    console.error(`Error fetching quiz for lesson ${req.params.lessonId}:`, error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid lesson ID format'
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server Error: Unable to fetch quiz questions',
      error: error.message
    });
  }
};

// @desc    Submit quiz answers, calculate score, update progress
// @route   POST /api/quiz/submit
// @access  Public
const submitQuiz = async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const { lessonId, answers } = req.body;

    if (!lessonId) {
      return res.status(400).json({
        success: false,
        message: 'Lesson ID is required'
      });
    }

    // Validate that lessonId is a syntactically correct MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(lessonId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Lesson ID format'
      });
    }

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Answers must be an array'
      });
    }

    // Validate that question IDs in the answers array are syntactically correct
    for (const ans of answers) {
      if (!ans || !ans.questionId || !mongoose.Types.ObjectId.isValid(ans.questionId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or missing Question ID format in answers'
        });
      }
    }

    // 1. Check if the lesson exists
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: `Lesson not found with id ${lessonId}`
      });
    }

    // 2. Fetch quiz questions for this lesson
    const questions = await Quiz.find({ lesson: lessonId });
    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No quiz questions found for this lesson'
      });
    }

    // 3. Resolve user identity (fallback to default user if not logged in)
    let userId = req.user?._id || req.user?.id || req.body.userId || req.headers['user-id'];
    if (!userId) {
      let defaultUser = await User.findOne();
      if (!defaultUser) {
        defaultUser = await User.create({
          username: 'default_learner',
          email: 'learner@example.com',
          password: 'password123'
        });
      }
      userId = defaultUser._id;
    } else {
      // Validate provided userId format
      if (mongoose.Types.ObjectId.isValid(userId)) {
        const userExists = await User.findById(userId);
        if (!userExists) {
          return res.status(404).json({
            success: false,
            message: 'Specified User not found'
          });
        }
      }
    }

    // 4. Calculate score
    let correctCount = 0;

    questions.forEach((q) => {
      // Find the user's answer matching this question
      const matchedAns = answers.find(
        (a) => a && a.questionId && a.questionId.toString() === q._id.toString()
      );

      const userAnswer = matchedAns ? (matchedAns.selectedOption || matchedAns.answer || matchedAns.selectedAnswer || '') : '';

      const isCorrect = userAnswer.toString().trim().toLowerCase() === q.correctAnswer.toString().trim().toLowerCase();
      if (isCorrect) {
        correctCount++;
      }
    });

    const totalQuestions = questions.length;
    const scorePercentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const isCompleted = scorePercentage >= 60; // 60% passing threshold

    // 5. Save/update progress (Compound index unique user+lesson), preserving maximum score and completed status
    let progress = await Progress.findOne({ user: userId, lesson: lessonId });
    if (progress) {
      if (scorePercentage > progress.score) {
        progress.score = scorePercentage;
      }
      progress.isCompleted = progress.isCompleted || isCompleted;
      progress.completedAt = new Date();
      await progress.save();
    } else {
      progress = await Progress.create({
        user: userId,
        lesson: lessonId,
        score: scorePercentage,
        isCompleted,
        completedAt: new Date()
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        score: scorePercentage,
        isCompleted,
        totalQuestions,
        correctAnswersCount: correctCount,
        progressId: progress._id
      }
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format in submission'
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server Error: Unable to submit quiz answers',
      error: error.message
    });
  }
};

module.exports = {
  getQuizByLesson,
  submitQuiz
};
