const mongoose = require('mongoose');

const QuizSchema = new mongoose.Schema(
  {
    // --- RELATIONSHIP: Links this question to a specific Lesson (One-to-Many) ---
    // One Lesson can have many Quiz questions
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson', // References the 'Lesson' model
      required: [true, 'Quiz must belong to a lesson'],
    },
    question: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
    },
    // Multiple choice options stored as an array
    options: {
      type: [String],
      validate: {
        validator: (arr) => arr.length >= 2,
        message: 'A quiz question must have at least 2 options',
      },
    },
    // The correct answer (should match one of the options)
    correctAnswer: {
      type: String,
      required: [true, 'Correct answer is required'],
      trim: true,
    },
    // Optional: score weight for this question
    points: {
      type: Number,
      default: 10,
    },
  },
  {
    timestamps: true,
  }
);

// --- CASCADING DELETE ---
// When a Lesson is deleted, this middleware automatically removes all its Quiz questions.
// This prevents "orphan" quiz data from accumulating in the DB.
// Usage: Triggered when you call `lesson.deleteOne()` in your controller.
QuizSchema.pre('deleteMany', async function (next) {
  // 'this' refers to the query filter, not a document
  next();
});

// The actual cascading delete logic is handled via a Lesson post-hook.
// See models/Lesson.js for the full implementation.

module.exports = mongoose.model('Quiz', QuizSchema);
