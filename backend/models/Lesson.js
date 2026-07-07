const mongoose = require('mongoose');

// --- CASCADING DELETE HOOK ---
// This must be defined AFTER Quiz and Progress models are created.
// When a lesson is deleted via lesson.deleteOne(), this hook fires and
// automatically removes all associated Quiz questions and Progress records.
// This prevents "orphan data" (kachra) from building up in the database.

const LessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Lesson title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    // Distinguishes between French and German content
    language: {
      type: String,
      required: [true, 'Language is required'],
      enum: {
        values: ['French', 'German'],
        message: 'Language must be either "French" or "German"',
      },
    },
    // Controls the display order within a language (e.g., Lesson 1, 2, 3...)
    order: {
      type: Number,
      required: [true, 'Lesson order is required'],
      min: [1, 'Order must be a positive number'],
    },
    content: {
      type: String, // The actual lesson text/HTML content
    },
  },
  {
    timestamps: true,
  }
);

// Ensure no two lessons share the same order within the same language
// e.g., French can have order:1 AND German can have order:1, but two French lessons cannot both be order:1
LessonSchema.index({ language: 1, order: 1 }, { unique: true });

// --- POST HOOK: Cascading Delete ---
// Fires AFTER a lesson document is removed using lesson.deleteOne()
// Automatically cleans up all child Quiz questions and Progress records
LessonSchema.post('deleteOne', { document: true, query: false }, async function () {
  const lessonId = this._id;
  // Lazy-require to avoid circular dependency issues at module load time
  const Quiz = require('./Quiz');
  const Progress = require('./Progress');

  await Quiz.deleteMany({ lesson: lessonId });
  await Progress.deleteMany({ lesson: lessonId });

  console.log(`🗑️  Cascading delete: Removed all Quizzes and Progress for Lesson ${lessonId}`);
});

module.exports = mongoose.model('Lesson', LessonSchema);
