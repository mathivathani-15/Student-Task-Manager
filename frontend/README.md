# Student Task Manager

A web application to manage student tasks with full **CRUD functionality**.  
Students can **create, edit, delete, and mark tasks as completed**. The app features a **LinkedIn-inspired theme** for a professional look.

---

## Features

- Add new tasks with a title and completed status.
- Edit existing tasks.
- Mark tasks as **completed** or **pending**.
- Delete tasks.
- Responsive UI with a clean student-friendly design.
- Built with **React.js** (frontend) and **Node.js + Express** (backend) with **MongoDB** database.

---

## Folder Structure

student-task-manager/
├── backend/ # Node.js + Express backend
│ ├── controllers/ # Task controller logic
│ ├── models/ # Mongoose models
│ ├── routes/ # Express routes
│ └── server.js # Server entry point
└── frontend/ # React frontend
├── src/
│ ├── components/ # TaskForm, TaskList
│ ├── pages/ # HomePage
│ ├── styles/ # CSS files
│ └── App.js
└── package.json


---

## Installation

### Prerequisites

- Node.js (v18 or later recommended)
- npm (comes with Node.js)
- MongoDB (local or Atlas cloud instance)

### Backend Setup

```bash
cd backend
npm install

### Create a .env file in the backend folder with
MONGO_URI=<Your MongoDB connection string>
PORT=5000

### Start the backend server:
npm start

The backend will run on http://localhost:5000

### Frontend Setup
cd frontend
npm install
npm start

The frontend will run on http://localhost:3000

### API Endpoints
| Method | Endpoint         | Description            |
| ------ | ---------------- | ---------------------- |
| GET    | `/api/tasks`     | Get all tasks          |
| POST   | `/api/tasks`     | Create a new task      |
| GET    | `/api/tasks/:id` | Get a specific task    |
| PUT    | `/api/tasks/:id` | Update a specific task |
| DELETE | `/api/tasks/:id` | Delete a specific task |


### Usage

Open the app in your browser: http://localhost:3000

Add a task using the Add Task form.

Mark the task as completed using the checkbox.

Edit tasks by clicking Edit, then update the details and save.

Delete tasks using the Delete button.

### Notes

The Completed checkbox in the form is used to set a task as completed immediately or while editing.

Task list updates dynamically after creating, updating, or deleting a task.

Supports at least 10 tasks at a time.

UI styled with a LinkedIn-inspired theme and responsive layout.

### Optional Enhancements

Input validation and error messages.

Confirmation dialogs for deletion/updating.

Additional styling and color themes.

### Deployment

To build the frontend for production:

cd frontend
npm run build

Serve the build folder using a static server or integrate with the backend.

### License

This project is free to use and modify.
This version:  
- Fixes all formatting issues.  
- Properly formats code blocks and tables.  
- Clarifies instructions and grammar.  
- Ready for **frontend folder `README.md` replacement**.  



