const express = require("express");
const router = express.Router();
const { addnotes, updateNotes, getAllNotes, getSingleNote, deleteNote, searchNotes } = require("../controller/notes.controller");
const rateLimit = require('express-rate-limit');

// Rate Limiter
const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: "Too many requests. Max 5 notes per minute allowed."
});


// Routes

router.get('/search', searchNotes);

router.post("/add-notes", limiter, addnotes);
router.put("/update-notes/:id", updateNotes);
router.get("/notes", getAllNotes);
router.get("/get-single-note/:id", getSingleNote);
router.delete("/delete-notes/:id", deleteNote);












module.exports = router;