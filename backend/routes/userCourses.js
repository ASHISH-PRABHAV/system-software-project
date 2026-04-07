const express = require("express");
const router = express.Router();
const db = require("../db");


// ===============================
// ADD COURSE TO USER
// ===============================
router.post("/", (req, res) => {
    const { user_id, course_id } = req.body;

    if (!user_id || !course_id) {
        return res.status(400).json({ message: "Missing user_id or course_id" });
    }

    const query = `
        INSERT INTO user_courses (user_id, course_id)
        VALUES (?, ?)
    `;

    db.query(query, [user_id, course_id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json(err);
        }

        res.json({ message: "Course added successfully" });
    });
});


// ===============================
// GET QUIZZES BASED ON USER COURSES
// ⚠️ MUST COME BEFORE "/:user_id"
// ===============================
router.get("/quizzes/:user_id", (req, res) => {
    const { user_id } = req.params;

    const query = `
        SELECT DISTINCT q.*
        FROM user_courses uc
        JOIN quizzes q ON uc.course_id = q.course_id
        WHERE uc.user_id = ?
    `;

    db.query(query, [user_id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json(err);
        }

        res.json(result);
    });
});


// ===============================
// GET USER COURSES
// ===============================
router.get("/:user_id", (req, res) => {
    const { user_id } = req.params;

    const query = `
        SELECT c.*
        FROM user_courses uc
        JOIN courses c ON uc.course_id = c.course_id
        WHERE uc.user_id = ?
    `;

    db.query(query, [user_id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json(err);
        }

        res.json(result);
    });
});


module.exports = router;