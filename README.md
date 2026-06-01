# 📋 Full-Stack MERN Todo Application

A lightweight, fully functional Full-Stack (MERN) Todo application featuring a modern React frontend and a robust Node.js/Express backend integrated with MongoDB Atlas for persistent cloud data storage.

This project implements complete **CRUD** (Create, Read, Update, Delete) operations, allowing users to seamlessly manage daily tasks in real-time.

---

## 🚀 Features

* **Create (POST):** Add new tasks instantly via a dynamic input form.
* **Read (GET):** Fetch and display live todo items from the MongoDB cloud database upon initialization.
* **Update (PUT):** Toggle task completion status dynamically (strikes through completed tasks).
* **Delete (DELETE):** Permanently remove tasks from both the UI and the database.
* **Asynchronous Safety:** Built with state-synchronization patterns (`isMounted` flag/cleanup functions) to prevent memory leaks and cascading renders.

---

## 🛠️ Tech Stack

**Frontend:**
* React (Functional Components & Hooks: `useState`, `useEffect`)
* Vite (Ultra-fast build tool and development server)
* JavaScript (ES6+)

**Backend:**
* Node.js & Express.js (RESTful API Architecture)
* MongoDB Atlas (Cloud Database)
* Mongoose (ODM / Schema Validation)
* CORS Middleware (Cross-Origin Resource Sharing)

---

## 📂 Repository Structure (Monorepo)

```text
mern-todo-app/
|-- TODO-FRONTEND/          # React + Vite Frontend Application
|   |-- src/
|   |   |-- App.jsx         # Main application logic and API integrations
|   |   |-- main.jsx        # React DOM mounting point
|   |-- package.json
|   |-- .gitignore
|-- TODO-BACKEND/           # Node.js + Express Backend API
|   |-- Todo.js             # Mongoose Schema definition
|   |-- index.js            # Express server configuration and API routes
|   |-- package.json
|   |-- .env                # Environment variables (needs to be created)
|   |-- .gitignore
```

---

## ⚙️ Installation and Setup

Follow these steps to run the entire application locally on your machine.

1. Clone the Repository
```bash
git clone <your-repository-link>
cd mern-todo-app
```

2. Backend Setup
Navigate to the backend directory:
```bash
cd TODO-BACKEND
```

Install dependencies:
```bash
npm install
```

**Configure Environment Variables:**
Create a `.env` file in the `TODO-BACKEND` directory and add your MongoDB connection string:
```env
MONGO_URI=your_mongodb_connection_string_here
```

Start the Node.js server:
```bash
node index.js
```

The server will spin up and connect to MongoDB Atlas at `http://localhost:3000`

3. Frontend Setup
Open a new terminal window and navigate to the frontend directory:
```bash
cd TODO-FRONTEND
```

Install dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```

Open your browser and navigate to http://localhost:5173 to view the app!

---

## 📡 API Endpoints

The backend exposes the following RESTful API endpoints at http://localhost:3000

Method: GET
Endpoint: /api/todos
Description: Retrieves all todo items from the database.

Method: POST
Endpoint: /api/todos
Description: Creates a new todo item (Requires JSON body: { "title": "string" })

Method: PUT
Endpoint: /api/todos/:id
Description: Updates a specific todo's completion status.

Method: DELETE
Endpoint: /api/todos/:id
Description: Deletes a specific todo item permanently.

---

## 📝 License
This project is open-source and available under the MIT License.