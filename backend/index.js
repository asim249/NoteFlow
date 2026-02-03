const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");
const notesRoute = require("./routes/notes.route");
const mongoose = require('mongoose');



const connectDB = () => {mongoose.connect('mongodb://127.0.0.1:27017/NotesApp')
    .then(() => console.log('Connected to DB'))
    .catch((err) => console.log(err))
}
connectDB();


app.use(cors());
// middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());


app.use("/api/notes", notesRoute);

app.listen(2000, () => console.log(` app listening on port 2000 /n http://localhost:2000`));