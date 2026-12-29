const router = require("express").Router();
const Request = require("../models/Request");

router.get("/", async (req, res) => {
    try {
        res.json(await Request.find());
    } catch (err) {
        res.status(500).json({ error: "Could not fetch requests" });
    }
});

router.post("/", async (req, res) => {
    try {
        res.status(201).json(await Request.create(req.body));
    } catch (err) {
        res.status(400).json({ error: "Invalid data" });
    }
});

module.exports = router;
