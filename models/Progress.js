const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: Number, required: true },
  completedLessons: [{ type: String }], // Array of lesson IDs or titles
  quizScores: [{
    quizId: String,
    score: Number,
    total: Number,
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model("Progress", progressSchema);
