const router = require("express").Router();
const Book = require("../models/Book");

router.get("/", async (req, res) => {
    try {
        res.json(await Book.find());
    } catch (err) {
        res.status(500).json({ error: "Could not fetch books" });
    }
});

router.post("/", async (req, res) => {
    try {
        res.status(201).json(await Book.create(req.body));
    } catch (err) {
        res.status(400).json({ error: "Invalid data" });
    }
});

module.exports = router;
