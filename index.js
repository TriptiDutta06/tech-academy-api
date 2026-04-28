require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const User = require("./models/User");
const Progress = require("./models/Progress");

const Enrollment = require("./models/Enrollment");

const Contact = require("./models/Contact");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("<h1>Tech Academy API is running</h1><p>Visit <a href='/api/courses'>/api/courses</a> to see the catalog.</p>");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend is reachable" });
});
app.use("/api/auth", authRoutes);
app.use("/api/user", require("./routes/user"));

const courses = require("./data/courses");

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
});

// Contact Route
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    const newMessage = new Contact({ name, email, message });
    await newMessage.save();
    res.json({ message: "Your message has been sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error sending message" });
  }
});

// Enrollment & Progress Routes
app.post("/api/enroll", async (req, res) => {
  const { userId, courseId } = req.body;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check if already enrolled in the new model
    const existingEnrollment = await Enrollment.findOne({ userId, courseId });
    if (existingEnrollment) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    // Save enrollment in Enrollment model
    const enrollment = new Enrollment({ userId, courseId });
    await enrollment.save();

    // Also update User model for backward compatibility/easy access if needed
    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
      await user.save();
      
      // Initialize progress for this course
      const newProgress = new Progress({ userId, courseId, completedLessons: [] });
      await newProgress.save();
    }
    
    res.json({ message: "Enrolled successfully", enrolledCourses: user.enrolledCourses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error enrolling in course" });
  }
});

app.get("/api/users/:userId/enrolled", async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.params.userId });
    const enrolledIds = enrollments.map(e => e.courseId);
    res.json({ enrolledCourses: enrolledIds });
  } catch (err) {
    res.status(500).json({ message: "Error fetching enrollments" });
  }
});

app.get("/api/my-courses/:userId", async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.params.userId });
    const enrolledIds = enrollments.map(e => e.courseId);
    const myCourses = courses.filter(c => enrolledIds.includes(c.id));
    res.json(myCourses);
  } catch (err) {
    res.status(500).json({ message: "Error fetching my courses" });
  }
});

app.post("/api/progress/update", async (req, res) => {
  const { userId, courseId, lessonId } = req.body;
  try {
    let progress = await Progress.findOne({ userId, courseId });
    if (!progress) {
      progress = new Progress({ userId, courseId, completedLessons: [lessonId] });
    } else if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    }
    await progress.save();
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: "Error updating progress" });
  }
});

app.get("/api/progress/:userId/:courseId", async (req, res) => {
  try {
    const progress = await Progress.findOne({ userId: req.params.userId, courseId: req.params.courseId });
    res.json(progress || { completedLessons: [] });
  } catch (err) {
    res.status(500).json({ message: "Error fetching progress" });
  }
});

app.post("/api/progress/quiz", async (req, res) => {
  const { userId, courseId, quizId, score, total } = req.body;
  try {
    let progress = await Progress.findOne({ userId, courseId });
    if (!progress) progress = new Progress({ userId, courseId, completedLessons: [], quizScores: [] });
    
    progress.quizScores.push({ quizId, score, total });
    await progress.save();
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: "Error saving quiz score" });
  }
});


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});