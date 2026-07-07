const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json()); // Parse incoming JSON request bodies

// --- ROUTES ---
const lessonRoutes = require('./routes/lessonRoutes');
const quizRoutes = require('./routes/quizRoutes');

app.use('/api/lessons', lessonRoutes);
app.use('/api/quiz', quizRoutes);

// --- ROOT HEALTH CHECK ---
app.get('/', (req, res) => {
  res.json({ message: '✅ Language Learning API is running!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
