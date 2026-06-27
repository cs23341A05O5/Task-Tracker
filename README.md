# 📋 MERN Stack Task Tracker

I built this Task Tracker web application from scratch as my college computer science academic project. The application is a full-stack MERN (MongoDB, Express, React, Node.js) app that allows users to manage tasks with title validations, status tracking, priority classifications, and customizable due dates. 

## Project Overview

For this academic assignment, I wanted to build a real-world utility that is clean, responsive, and extremely intuitive to use. This task manager separates concern layers cleanly: a RESTful API built on Express/Node and MongoDB, and an interactive frontend built in React that communicates with our backend server. I avoided using major component libraries (like Bootstrap, Tailwind, or Material UI) to challenge myself and write all the CSS from scratch using modern grid layouts, flex elements, and smooth custom keyframe animations.

---

## Tech Stack

- **Frontend:**
  - React.js (Component-driven UI architecture)
  - Custom React Hooks (encapsulating state and filtering logic)
  - Axios (asynchronous HTTP calls)
  - Vanilla CSS (CSS variables, custom keyframe transitions, responsive design)
- **Backend:**
  - Node.js (JavaScript runtime)
  - Express.js (REST API backend server framework)
  - Mongoose (Object Data Modeling (ODM) library for MongoDB)
- **Database:**
  - MongoDB (NoSQL Document Store)
  - MongoDB Atlas (Cloud database hosting)

---

## Features

- **CRUD Operations:** Create, Read, Update, and Delete tasks smoothly.
- **Dynamic Search:** Manual debounced search (300ms delay) that queries title and description text fields without hammering the database with API requests.
- **Robust Filtering:** Filter tasks instantly by Status (`todo`, `in progress`, `done`) or Priority (`low`, `medium`, `high`).
- **Flexible Sorting:** Sort dynamically by Creation Date, Due Date, or Priority (alphabetical) in either Ascending (`↑`) or Descending (`↓`) order.
- **Inline Editing:** Edit tasks inline without shifting context or redirecting to new pages.
- **Overdue Indicator:** Highlight tasks in flashing red text if they are past their due date and haven't been completed yet.
- **Toast Notifications:** Smooth floating slide-in Toast messages confirming successful CRUD operations or displaying specific API error messages.
- **Responsive Layout:** A pure CSS grid that scales from 3 columns on desktop, to 2 columns on tablet, down to 1 column on mobile.

---

## Folder Structure

```
task-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js
│   │   ├── components/
│   │   │   ├── FilterBar.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── Toast.jsx
│   │   ├── hooks/
│   │   │   └── useTasks.js
│   │   ├── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js installed on your machine (v16+ recommended).
- MongoDB installed locally OR a MongoDB Atlas cluster URI.

### 1. Backend Setup
1. Open your terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `backend` folder (you can copy `.env.example` as a template):
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your connection strings:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://yourUsername:yourPassword@cluster0.xxxx.mongodb.net/tasktracker?retryWrites=true&w=majority
   ```
5. Start the backend server in development mode (using nodemon):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal window and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `frontend` folder to set the API endpoint:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```
4. Start the React development server:
   ```bash
   npm start
   ```
5. Your browser should open automatically and load the app at `http://localhost:3000`.

---

## API Endpoints Table

| Method | Route | Description |
| :--- | :--- | :--- |
| **GET** | `/api/tasks` | Fetch tasks list. Supports optional filters: `status`, `priority`, `search` (regex), `sortBy`, and `order`. |
| **POST** | `/api/tasks` | Create a new task. Requires `title` field. |
| **GET** | `/api/tasks/:id` | Fetch details of a single task by ID. |
| **PUT** | `/api/tasks/:id` | Update an existing task. Allows partial updates. |
| **DELETE** | `/api/tasks/:id` | Delete a task. |

---

## Screenshots

> Add screenshots here

---

## Deployment Guidance

### Database (MongoDB Atlas)
1. Set up a free-tier M0 cluster on MongoDB Atlas.
2. In the Network Access tab, add IP address `0.0.0.0/0` to allow connections from Render hosting servers.
3. Obtain your connection URL and replace placeholders with database credentials.

### Backend (Render)
1. Deploy the backend to Render as a Web Service.
2. Add your Environment Variables in the service settings page:
   - `MONGO_URI` = `[your-atlas-connection-string]`
   - `PORT` = `5000` (or leave default, Render maps it automatically)
3. Placeholder URL: `https://task-tracker-api-student.onrender.com`

### Frontend (Vercel)
1. Deploy the frontend folder to Vercel.
2. Add the Environment Variable in Vercel settings:
   - `REACT_APP_API_URL` = `https://[your-render-backend-url]/api`
3. Vercel automatically deploys updates upon code pushes.
4. Placeholder URL: `https://task-tracker-student.vercel.app`

---

## What I Learned

- **REST API Query Design:** I learned how to build modular backend query pipelines in Express using Mongoose, enabling the frontend to filter and sort directly in the database rather than downloading all records and parsing them in memory.
- **Custom React Hooks:** Writing `useTasks.js` helped me understand how to bundle state variables, network requests, and effect hooks into a reusable hook. This made `App.js` look much cleaner and easier to read.
- **CORS Policies:** I spent hours debugging connection errors between ports 3000 and 5000, and finally understood how `cors` middleware on Express enables web applications on different origins to securely share resources.
- **Debounce Logic:** Implementing debounce manually in `SearchBar.jsx` using `useEffect` and `setTimeout` cleanup returned clear insight into how React cleans up scheduled callbacks on inputs to prevent API overload.
