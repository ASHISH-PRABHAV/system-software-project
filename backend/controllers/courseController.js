const db = require("../db")

// ADD COURSE
exports.addCourse = (req, res) => {

    const {
        title,
        description,
        provider_id,
        category_id,
        price,
        rating,
        level,
        course_url,
        is_paid
    } = req.body

    const query = `
        INSERT INTO courses
        (title, description, provider_id, category_id, price, rating, level, course_url, is_paid)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `

    db.query(
        query,
        [title, description, provider_id, category_id, price, rating, level, course_url, is_paid],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message: "Course added successfully"
            })
        }
    )
}

// GET ALL COURSES

exports.getCourses = (req, res) => {

    const query = `
    SELECT 
    courses.course_id,
    courses.title,
    courses.price,
    courses.rating,
    courses.level,
    courses.course_url,
    providers.provider_name,
    categories.category_name
    FROM courses
    JOIN providers 
    ON courses.provider_id = providers.provider_id
    JOIN categories 
    ON courses.category_id = categories.category_id
    `

    db.query(query, (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(results)
    })
}


// FILTER COURSES

exports.filterCourses = (req, res) => {

    const { category_id, provider_id } = req.query

    let query = `
    SELECT * FROM courses
    WHERE 1=1
    `

    if (category_id) {
        query += ` AND category_id = ${category_id}`
    }

    if (provider_id) {
        query += ` AND provider_id = ${provider_id}`
    }

    db.query(query, (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(results)
    })
}


// COMPARE COURSES

exports.compareCourses = (req, res) => {

    const { ids } = req.body

    const query = `
    SELECT
    title,
    price,
    rating,
    level,
    course_url
    FROM courses
    WHERE course_id IN (?)
    `

    db.query(query, [ids], (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(results)
    })
}

// UPDATE COURSE

exports.updateCourse = (req, res) => {

    const course_id = req.params.id

    const {
        title,
        description,
        provider_id,
        category_id,
        price,
        rating,
        level,
        course_url,
        is_paid
    } = req.body

    const query = `
    UPDATE courses
    SET
    title = ?,
    description = ?,
    provider_id = ?,
    category_id = ?,
    price = ?,
    rating = ?,
    level = ?,
    course_url = ?,
    is_paid = ?
    WHERE course_id = ?
    `

    db.query(
        query,
        [
            title,
            description,
            provider_id,
            category_id,
            price,
            rating,
            level,
            course_url,
            is_paid,
            course_id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message: "Course updated successfully"
            })
        }
    )
}



// DELETE COURSE

exports.deleteCourse = (req, res) => {

    const course_id = req.params.id

    const query = `
    DELETE FROM courses
    WHERE course_id = ?
    `

    db.query(query, [course_id], (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json({
            message: "Course deleted successfully"
        })
    })
}