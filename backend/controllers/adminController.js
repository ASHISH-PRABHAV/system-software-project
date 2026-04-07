const db = require("../db")

exports.getAnalytics = (req, res) => {

    const analytics = {}

    const usersQuery = "SELECT COUNT(*) AS total_users FROM users"
    const coursesQuery = "SELECT COUNT(*) AS total_courses FROM courses"
    const quizzesQuery = "SELECT COUNT(*) AS total_quiz_attempts FROM quiz_attempts"

    db.query(usersQuery, (err, usersResult) => {

        if (err) return res.status(500).json(err)

        analytics.users = usersResult[0].total_users

        db.query(coursesQuery, (err, coursesResult) => {

            if (err) return res.status(500).json(err)

            analytics.courses = coursesResult[0].total_courses

            db.query(quizzesQuery, (err, quizzesResult) => {

                if (err) return res.status(500).json(err)

                analytics.quiz_attempts = quizzesResult[0].total_quiz_attempts

                res.json(analytics)

            })

        })

    })

}