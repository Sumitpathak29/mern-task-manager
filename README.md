# TaskMe – MERN Task Manager

TaskMe is a full-stack task management application built using the MERN stack. It provides a centralized platform for managing tasks, tracking progress, organizing teams, and monitoring overall productivity through an interactive dashboard.

## Features

- **Interactive Dashboard:** View task statistics, completion status, and task priorities through visual charts.
- **Task Management:** Create, update, delete, duplicate, and organize tasks.
- **Task Prioritization:** Categorize tasks based on priority levels such as High, Medium, and Low.
- **Task Tracking:** Organize tasks into To Do, In Progress, and Completed stages.
- **Team Management:** View team members and manage task assignments.
- **Task Activities:** Track activities and updates associated with tasks.
- **Trash Management:** Manage deleted tasks.
- **Authentication:** User authentication with JWT-based authorization.
- **Responsive UI:** Interface designed to work across different screen sizes.

## Tech Stack

### Frontend
- React.js
- Vite
- Redux Toolkit
- RTK Query
- React Router
- Tailwind CSS
- Recharts
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

## Project Structure

```text
mern-task-manager/
│
├── client/                 # React frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── utils/
│   └── package.json
│
├── server/                 # Express backend
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Sumitpathak29/mern-task-manager.git
cd mern-task-manager
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual MongoDB connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## MongoDB Atlas Configuration

To connect the application to MongoDB Atlas:

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Create a database user with a username and password.
4. Configure Network Access to allow your IP address.
5. Copy your MongoDB connection string.
6. Add the connection string to `MONGO_URI` in your server `.env` file.

**Note:** Never commit your `.env` file or expose database credentials and secret keys publicly.

## Future Improvements

- Cloud deployment using AWS.
- Enhanced dashboard analytics.
- Real-time task updates and notifications.
- Improved user experience and accessibility.
- Additional task filtering and search capabilities.

## Author

**Sumit Pathak**

- GitHub: [Sumitpathak29](https://github.com/Sumitpathak29)
- Project Repository: [MERN Task Manager](https://github.com/Sumitpathak29/mern-task-manager)

## Screenshots

_Add screenshots of the application below._

### Login Page

<img width="1345" height="710" alt="WhatsApp Image 2026-12-01 at 16 36 46" src="https://github.com/user-attachments/assets/11dffeee-3ba6-4c92-b674-5a730ed5971f" />

<!-- Add your login screenshot here -->
![TaskMe Login Page](screenshots/login.png)


### Dashboard
<img width="1919" height="921" alt="image" src="https://github.com/user-attachments/assets/9a4b0147-28e7-43fa-a281-893ac45519aa" />


<!-- Add your dashboard screenshot here -->
![TaskMe Dashboard](screenshots/dashboard.png)
