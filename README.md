# TaskCase Frontend

This is the **frontend interface** for the TaskCase application — a simple, responsive task management panel built with **React + Axios + Bootstrap**.
It connects directly to the ASP.NET Core Web API backend (TaskCase.WebAPI) and supports full CRUD operations through a clean, modern UI.

---

## Technologies Used

| Tool                 | Purpose                   |
| -------------------- | ------------------------- |
| **React (Vite)**     | UI Framework              |
| **Axios**            | HTTP client for API calls |
| **Bootstrap 5**      | Layout and styling        |
| **JavaScript (ES6)** | Logic & interactivity     |
| **.NET Web API**     | Backend data source       |

---

## Features Implemented
- **List Tasks** — Displays all tasks with dynamic status colours:
  - Completed (green)
  - InProgress (yellow)
  - Waiting (white) 
- **Filter system** — users can filter tasks by:
  - Quickly filter tasks based on their current state.
- **Add New Task** — Users can create a new task with:
  - Title
  - Description 
  - Date & Time
  - Status  
- **Edit Tasks** — Tasks can be updated directly in a modal window.
- **Delete Tasks (Soft Delete)**
  - Their colours remain visible to preserve status meaning.
  - Deleted items cannot be edited or deleted again. 

---

## Project Structure
```text
taskcase-frontend/
 ┣ public/
 ┣ src/
 ┃ ┣ App.jsx
 ┃ ┗ main.jsx
 ┣ package.json
```
---

## Run Locally
```bash
# Clone the repository
git clone https://github.com/ahmethe/Task-Case-Frontend.git
cd taskcase-frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```