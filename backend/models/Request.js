const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    student: { type: String, required: true },
    book: { type: String, required: true }
});

module.exports = mongoose.model("Request", schema);
