# 📝 Notes Application – Backend (Node.js + Express + MongoDB)

A clean and robust **Notes Management Backend API** built using **Node.js, Express, and MongoDB**, designed to work seamlessly with a **React (JSX) frontend**.  
This project emphasizes **strong validation, clean API design, and security**, making it suitable for **academic assignments, portfolio projects, and real-world use cases**.

---

## 🚀 Project Overview

This Notes Application backend allows users to:

- Create notes with validated input
- Update notes safely with change detection
- Search notes using keywords
- Fetch all notes or a single note
- Delete notes securely
- Prevent API abuse using rate limiting

All APIs are REST-based and communicate via JSON.

---

## 🧩 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **CORS**
- **Express Rate Limit**

---

## ✨ Features

### ➕ Add Notes
- Requires both **title** and **content**
- Trims extra spaces automatically
- Blocks empty or whitespace-only input
- Automatically calculates and stores word count
- Rate-limited to **5 requests per minute per IP**

---

### ✏️ Update Notes
- Supports partial updates (title or content)
- Prevents empty updates
- Updates only when actual changes are detected
- Recalculates word count if content changes
- Returns a message if no update is required

---

### 🔍 Search Notes
- Keyword-based search
- Searches in **title** and **content**
- Case-insensitive
- Cleans extra spaces in search query

---

### 📄 Fetch Notes
- Get all notes (sorted by latest first)
- Get a single note using ID
- Proper handling if note does not exist

---

### 🗑️ Delete Notes
- Delete note using ID
- Safe deletion with confirmation response

---

## 🛡️ Validation & Security

- ❌ Prevents empty or whitespace-only inputs
- 🧹 Sanitizes user input
- 🔢 Auto word-count calculation
- 🚦 Rate limiting to avoid spam
- ❗ Meaningful error messages
- ✅ Proper HTTP status codes

---

## 📁 API Endpoints

| Method | Endpoint | Description |
|------|--------|------------|
| POST | `/api/notes/add-notes` | Create a new note |
| PUT | `/api/notes/update-notes/:id` | Update a note |
| GET | `/api/notes/notes` | Get all notes |
| GET | `/api/notes/get-single-note/:id` | Get single note |
| DELETE | `/api/notes/delete-notes/:id` | Delete a note |
| GET | `/api/notes/search?query=keyword` | Search notes |

---

## 🎯 Use Case

This backend is ideal for:

- MERN Stack projects
- Academic assignments
- Portfolio demonstrations
- Learning REST API development
- Notes or productivity applications

---

## 👤 Developer

**Asim Mir**  
Full Stack MERN Developer

---

## 📌 Notes

- Frontend is built using **React (JSX)**
- Backend follows a clean MVC structure
- Easily extendable for authentication and user roles

---

