const mongoose = require('mongoose');

// 1. Pehle models ko force-load/register karo  -> for schema testing
require('../models/User');
require('../models/Lesson');
require('../models/Quiz');
require('../models/Progress');



const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    // 2. Connection ke turant baad print karke verify karo  -> for schema testing
    console.log("Verified Models in System:", mongoose.modelNames());

  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Stop the server if DB connection fails
  }
};

module.exports = connectDB;
