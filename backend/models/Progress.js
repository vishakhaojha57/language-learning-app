const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema(
  {
    // --- FOREIGN KEY 1: Which user completed this? ---
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Progress must be linked to a user'],
    },
    // --- FOREIGN KEY 2: Which lesson was completed? ---
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
      required: [true, 'Progress must be linked to a lesson'],
    },
    // Score achieved on the quiz (0-100)
    score: {
      type: Number,
      default: 0,
      min: [0, 'Score cannot be negative'],
      max: [100, 'Score cannot exceed 100'],
    },
    // Whether the user has fully completed this lesson
    isCompleted: {
      type: Boolean,
      default: false,
    },
    // Timestamp of the last quiz attempt
    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// --- DATA INTEGRITY: Compound Unique Index (THE BRIDGE) ---
// This is the most important constraint in the schema.
// It ensures that for any given (user + lesson) pair, only ONE progress record exists.
// If a second quiz submission comes in for the same user & lesson, the controller
// must UPDATE the existing record instead of creating a new one (use findOneAndUpdate with upsert).
ProgressSchema.index({ user: 1, lesson: 1 }, { unique: true });

module.exports = mongoose.model('Progress', ProgressSchema);
