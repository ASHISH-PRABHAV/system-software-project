const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(bodyParser.json());

// ===============================
// ROUTE IMPORTS
// ===============================
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const quizRoutes = require("./routes/quizRoutes");
const adminRoutes = require("./routes/adminRoutes");
const userCoursesRoutes = require("./routes/userCourses"); // ✅ NEW

// ===============================
// ROUTES
// ===============================
app.use("/api/auth", authRoutes);

// Courses
app.use("/api", courseRoutes);

// Quiz
app.use("/api/quiz", quizRoutes);

// Admin
app.use("/api/admin", adminRoutes);

// ===============================
// USER COURSES (NEW FEATURE)
// ===============================
app.use("/api/user-courses", userCoursesRoutes); // ✅ NEW

// ===============================
// TEST ROUTE
// ===============================
app.get("/", (req, res) => {
    res.send("E-Learning Platform API Running");
});

// ===============================
// ERROR HANDLER
// ===============================
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: "Something went wrong",
        error: err.message
    });
});

// ===============================
// SERVER
// ===============================
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});