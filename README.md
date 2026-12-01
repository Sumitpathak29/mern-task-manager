TaskMe — MERN Task Manager
A task management application built with the MERN stack. TaskMe provides a dashboard for tracking task progress, organizing work by status and priority, and managing team activity.
Screenshots
Dashboard

Login

Screenshot note: The dashboard screenshot shows the frontend's sample dashboard data for UI preview. It is not evidence of a live MongoDB-backed session.

Features
- Dashboard with task summary cards and a priority chart
- Task organization by status: To Do, In Progress, and Completed
- Task priorities and team assignments
- Task listing and task activity views
- Team/user overview for administrative workflows
- Trash view for deleted tasks
- Authentication flow with JWT-based backend support
- Responsive React interface
Some features require a running backend and a configured MongoDB database. The dashboard screenshot above was captured using local demo data.
Tech Stack
Frontend
- React
- Vite
- Redux Toolkit
- RTK Query
- React Router
- Tailwind CSS
- Recharts
- React Icons
Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
Project Structure
mern-task-manager/
├── client/             # React frontend
├── server/             # Express API and MongoDB models
├── ui/                 # Project UI assets (if present)
└── README.md
Getting Started
Prerequisites
- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
1. Clone the repository
git clone https://github.com/Sumitpathak29/mern-task-manager.git
cd mern-task-manager
2. Configure the backend
cd server
npm install
Create a .env file inside server/:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
Replace the placeholders with your own values. Keep .env private; do not commit database credentials or secrets.

Start the backend:
npm run dev
3. Configure and start the frontend
Open a second terminal:
cd client
npm install
npm run dev
Open the local URL printed by Vite in the terminal (commonly http://localhost:5173 or the configured port).
MongoDB Atlas Setup
1. Create a cluster in MongoDB Atlas.
2. Create a database user and password.
3. Add your current IP address to the Atlas Network Access allowlist.
4. Copy the cluster connection string.
5. Put the connection string in server/.env as the value of MONGO_URI.
6. Replace the username, password, and database name in the URI as required.
Do not publish your actual connection string.
Demo / UI Preview
The dashboard screenshot was captured with local sample data and a temporary browser-side demo session to preview the protected frontend route. This preview does not create a real account or connect to MongoDB.

For full application functionality—including persistent users and tasks—configure MongoDB Atlas and run both the backend and frontend.
Author
Sumit Pathak
- GitHub: Sumitpathak29
- Repository: mern-task-manager



Built with React, Node.js, Express, and MongoDB.

