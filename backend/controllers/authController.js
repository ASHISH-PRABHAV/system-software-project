const db = require("../db")

// SIGNUP

exports.signup = (req, res) => {

    const { name, email, password } = req.body

    const query = `
    INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)
    `

    db.query(query, [name, email, password], (err, result) => {

        if (err) {
            console.log("Signup error:", err)
            return res.status(500).json(err)
        }

        res.json({
            message: "User registered successfully",
            user_id: result.insertId
        })
    })
}


// LOGIN

exports.login = (req, res) => {

    const { email, password } = req.body

    const query = `
    SELECT * FROM users
    WHERE email = ? AND password = ?
    `

    db.query(query, [email, password], (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        res.json({
            message: "Login successful",
            user: results[0]
        })
    })
}