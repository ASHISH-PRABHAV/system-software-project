const db = require("../db")

// CREATE QUIZ
exports.createQuiz = (req, res) => {

    const { course_id, title } = req.body

    const query = `
    INSERT INTO quizzes (course_id, title)
    VALUES (?, ?)
    `

    db.query(query, [course_id, title], (err, result) => {

        if (err) return res.status(500).json(err)

        res.json({ message: "Quiz created successfully" })
    })
}


// ADD QUESTION
exports.addQuestion = (req, res) => {

    const {
        quiz_id,
        question,
        option1,
        option2,
        option3,
        option4,
        correct_option
    } = req.body

    const query = `
    INSERT INTO questions
    (quiz_id, question, option1, option2, option3, option4, correct_option)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `

    db.query(
        query,
        [quiz_id, question, option1, option2, option3, option4, correct_option],
        (err, result) => {

            if (err) return res.status(500).json(err)

            res.json({ message: "Question added successfully" })
        }
    )
}


// GET QUIZ QUESTIONS
exports.getQuizQuestions = (req, res) => {

    const quiz_id = req.params.quiz_id

    const query = `
    SELECT * FROM questions
    WHERE quiz_id = ?
    `

    db.query(query, [quiz_id], (err, results) => {

        if (err) return res.status(500).json(err)

        res.json(results)
    })
}


// SUBMIT QUIZ
exports.submitQuiz = (req, res) => {

    const { user_id, quiz_id, score } = req.body

    const query = `
    INSERT INTO quiz_attempts (user_id, quiz_id, score)
    VALUES (?, ?, ?)
    `

    db.query(query, [user_id, quiz_id, score], (err, result) => {

        if (err) return res.status(500).json(err)

        res.json({ message: "Quiz submitted successfully" })
    })
}


// USER PROGRESS
exports.getUserProgress = (req, res) => {

    const user_id = req.params.user_id

    const query = `
    SELECT 
    quiz_attempts.quiz_id,
    quizzes.title,
    quiz_attempts.score,
    quiz_attempts.attempt_date
    FROM quiz_attempts
    JOIN quizzes ON quiz_attempts.quiz_id = quizzes.quiz_id
    WHERE quiz_attempts.user_id = ?
    `

    db.query(query, [user_id], (err, results) => {

        if (err) return res.status(500).json(err)

        res.json(results)
    })
}