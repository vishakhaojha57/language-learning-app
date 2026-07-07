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
    const { lessonId, answers } = req.body;

    if (!lessonId) {
      return res.status(400).json({
        success: false,
        message: 'Lesson ID is required'
      });
    }

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Answers must be an array'
      });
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

    // 3. Resolve user identity (fallback to default user if not logged in / provided)
    let userId = req.body.userId || req.headers['user-id'] || req.user?.id || req.user?._id;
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
      const userExists = await User.findById(userId);
      if (!userExists) {
        return res.status(404).json({
          success: false,
          message: 'Specified User not found'
        });
      }
    }

    // 4. Calculate score
    let correctCount = 0;
    let totalPoints = 0;
    let earnedPoints = 0;
    const detailedResults = [];

    questions.forEach((q, index) => {
      const questionPoints = q.points !== undefined ? q.points : 10;
      totalPoints += questionPoints;

      let userAnswer = '';
      // Try to match the answer
      const matchedAns = answers.find(a => 
        a && (
          (a.questionId && a.questionId.toString() === q._id.toString()) ||
          (a.question && a.question.trim().toLowerCase() === q.question.trim().toLowerCase())
        )
      );

      if (matchedAns) {
        userAnswer = matchedAns.answer || matchedAns.selectedAnswer || matchedAns.selectedOption || '';
      } else if (typeof answers[index] === 'string') {
        userAnswer = answers[index];
      } else if (answers[index] && typeof answers[index] === 'object') {
        userAnswer = answers[index].answer || answers[index].selectedAnswer || answers[index].selectedOption || '';
      }

      const isCorrect = userAnswer.toString().trim().toLowerCase() === q.correctAnswer.toString().trim().toLowerCase();
      if (isCorrect) {
        correctCount++;
        earnedPoints += questionPoints;
      }

      detailedResults.push({
        questionId: q._id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        userAnswer,
        isCorrect
      });
    });

    const scorePercentage = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    const isCompleted = scorePercentage >= 60; // 60% is passing threshold

    // 5. Upsert progress (Compound index unique user+lesson)
    const progress = await Progress.findOneAndUpdate(
      { user: userId, lesson: lessonId },
      {
        score: scorePercentage,
        isCompleted,
        completedAt: new Date()
      },
      { returnDocument: 'after', upsert: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      data: {
        score: scorePercentage,
        isCompleted,
        totalQuestions: questions.length,
        correctAnswersCount: correctCount,
        progressId: progress._id,
        details: detailedResults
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
