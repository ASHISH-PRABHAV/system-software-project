const express = require("express");
const router = express.Router();
const db = require("../db");

// ===============================
// GET COURSES WITH FILTER
// ===============================
router.get("/courses", (req, res) => {

    const { category_id, provider_id } = req.query;

    let query = `
        SELECT c.*, p.provider_name
        FROM courses c
        JOIN providers p ON c.provider_id = p.provider_id
        WHERE 1=1
    `;

    let values = [];

    if (category_id) {
        query += " AND c.category_id = ?";
        values.push(parseInt(category_id));
    }

    if (provider_id) {
        query += " AND c.provider_id = ?";
        values.push(parseInt(provider_id));
    }

    db.query(query, values, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// ===============================
// GET CATEGORIES
// ===============================
router.get("/categories", (req, res) => {
    db.query("SELECT * FROM categories", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// ===============================
// GET PROVIDERS
// ===============================
router.get("/providers", (req, res) => {
    db.query("SELECT * FROM providers", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// ===============================
// COMPARE COURSES
// ===============================
router.post("/compare", (req, res) => {

    let { ids } = req.body;

    if (!ids || ids.length < 2) {
        return res.status(400).json({ message: "Select at least 2 courses" });
    }

    ids = ids.map(id => parseInt(id)).filter(id => !isNaN(id));

    const placeholders = ids.map(() => "?").join(",");

    const query = `
        SELECT c.*, p.provider_name
        FROM courses c
        JOIN providers p ON c.provider_id = p.provider_id
        WHERE c.course_id IN (${placeholders})
    `;

    db.query(query, ids, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

module.exports = router;