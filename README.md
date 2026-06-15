# Task Management App

A full-stack Task Management web application built to help users create, update, manage, and track daily tasks efficiently.

## 🚀 Live Features

* Add new tasks
* View all tasks
* Update existing tasks
* Delete tasks
* Mark task status (Pending / Completed)
* Responsive user interface
* Frontend and backend connected using REST API

---

## 🛠 Tech Stack

### Frontend

* React.js
* CSS3
* JavaScript (ES6+)
* Axios

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 📂 Project Structure

Task Management/

├── backend/

│   ├── config/

│   │   └── db.js

│   ├── routes/

│   │   └── taskRoutes.js

│   ├── server.js

│   ├── package.json

│   └── .gitignore

├── frontend/

│   ├── src/

│   │   ├── components/

│   │   ├── services/

│   │   ├── App.jsx

│   │   └── main.jsx

│   ├── package.json

│   └── .gitignore

---

## ⚙️ Installation & Setup

### Clone Repository

git clone YOUR_REPOSITORY_URL

---

### Backend Setup

cd backend

npm install

Create `.env` file inside backend folder:

DB_HOST=localhost

DB_USER=root

DB_PASSWORD=your_password

DB_NAME=taskmanagerdb

Run backend server:

npm start

---

### Frontend Setup

cd frontend

npm install

Run frontend:

npm run dev

---

## API Endpoints

### Get All Tasks

GET /tasks

### Add New Task

POST /tasks

### Update Task

PUT /tasks/:id

### Delete Task

DELETE /tasks/:id

---

## Learning Outcomes

This project helped me practice:

* React component architecture
* State management
* API integration using Axios
* Building REST APIs with Express
* MySQL database connection
* Environment variable management using .env
* GitHub project management and version control

---

## Future Improvements

* User authentication
* Task deadlines and reminders
* Search and filter tasks
* Drag and drop task board
* Deployment to cloud

---

## Author

Hari

Aspiring Full Stack Developer
