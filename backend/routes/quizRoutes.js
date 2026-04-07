const express = require("express");
const router = express.Router();
const db = require("../db");


// ===============================
// GET ALL QUIZZES
// ===============================
router.get("/", (req, res) => {
    db.query("SELECT * FROM quizzes", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});


// ===============================
// GET QUESTIONS BY QUIZ ID
// ===============================
router.get("/:quiz_id", (req, res) => {

    const quiz_id = req.params.quiz_id;

    const query = `
        SELECT * FROM questions WHERE quiz_id = ?
    `;

    db.query(query, [quiz_id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});


// ===============================
// SUBMIT QUIZ
// ===============================
router.post("/submit", (req, res) => {

    const { user_id, quiz_id, answers } = req.body;

    const query = `SELECT * FROM questions WHERE quiz_id = ?`;

    db.query(query, [quiz_id], (err, questions) => {
        if (err) return res.status(500).json(err);

        let score = 0;

        questions.forEach(q => {
            if (answers[q.question_id] == q.correct_option) {
                score++;
            }
        });

        // Save attempt
        const insert = `
            INSERT INTO quiz_attempts (user_id, quiz_id, score)
            VALUES (?, ?, ?)
        `;

        db.query(insert, [user_id, quiz_id, score]);

        res.json({ score, total: questions.length });
    });
});

module.exports = router;