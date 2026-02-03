const Note = require('../model/notes.model')

// add notes
const addnotes = async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }
        const cleanTitle = title.trim();
        const cleanedContent = content.trim().replace(/\s+/g, ' ');
        if(cleanTitle === '' || cleanedContent === ''){
            return  res.status(400).json({ message: "Title and content cannot be empty or whitespace only" });
        }
        const wordCount = cleanedContent === '' ? 0 : cleanedContent.split(' ').length;
        const newNote = new Note({ title: cleanTitle, content: cleanedContent, wordCount });
        await newNote.save();
        res.status(201).json(newNote);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
// update notes
const updateNotes = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        if(!id){
            return res.status(400).json({ message: "Note ID is required" });
        }
        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        let isUpdated = false;

        // Update Title
        if(title !== undefined){
            const cleanTitle = title.trim();
            if(cleanTitle === ''){
                return res.status(400).json({ message: "Title cannot be empty or whitespace only" });
            }
        if(note.title !== cleanTitle){
            note.title = cleanTitle;
            isUpdated = true;
        }
    }
        // Update Content
        if(content !== undefined){
            const cleanedContent = content.trim().replace(/\s+/g, ' ');
            if(cleanedContent === ''){
                return res.status(400).json({ message: "Content cannot be empty or whitespace only" });
            }
            if(note.content !== cleanedContent){
                note.content = cleanedContent;
                note.wordCount = cleanedContent.split(' ').length;
                isUpdated = true;
            }
        }
        // Check if any field was updated
        if(!isUpdated){
            return res.status(400).json({ message: "No changes detected to update" });
        }
        await note.save();
        res.status(200).json(note);
        
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
// Search Notes
const searchNotes = async (req, res) => {
    try {
        const {query} = req.query;
        if(!query || query.trim() === ''){
            return res.status(400).json({ message: "Search query is required" });
        }
        const cleanQuery = query.trim().replace(/\s+/g, " ");
        const notes = await Note.find({
            $or: [
                { title: { $regex: cleanQuery, $options: 'i' } },
                { content: { $regex: cleanQuery, $options: 'i' } }
            ]
        });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
// get all notes
const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
// get single notes
const getSingleNote = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// delete notes
const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findByIdAndDelete(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
module.exports = { addnotes, updateNotes, getAllNotes, getSingleNote, deleteNote, searchNotes }