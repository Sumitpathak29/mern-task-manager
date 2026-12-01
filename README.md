\# MERN Task Manager



A full-stack task management application built using the MERN stack. The application helps teams organize tasks, manage workflows, track progress, and collaborate through a centralized dashboard.



\## Features



\- \*\*User Authentication:\*\* User registration and login with JWT-based authentication.

\- \*\*Task Management:\*\* Create, update, duplicate, and manage tasks.

\- \*\*Task Organization:\*\* Organize tasks and manage subtasks.

\- \*\*Dashboard:\*\* View task statistics and monitor task progress.

\- \*\*Task Activities:\*\* Track activities associated with tasks.

\- \*\*Trash Management:\*\* Move tasks to trash and restore or permanently delete them.

\- \*\*Notifications:\*\* View and manage notifications.

\- \*\*Role-Based Authorization:\*\* Different permissions for administrators and regular users.

\- \*\*Team Management:\*\* Manage team members and user information.



\## Tech Stack



| Category | Technologies |

|---|---|

| Frontend | React.js, JavaScript |

| State Management | Redux Toolkit, RTK Query |

| Routing | React Router |

| Styling | Tailwind CSS |

| Backend | Node.js, Express.js |

| Database | MongoDB, Mongoose |

| Authentication | JSON Web Tokens, bcryptjs |

| Development Tools | Git, GitHub, Vite, npm |



\## Project Structure



```text

mern-task-manager/

├── client/

│   ├── public/

│   └── src/

│       ├── components/

│       ├── pages/

│       ├── redux/

│       ├── assets/

│       └── utils/

│

├── server/

│   ├── controllers/

│   ├── middlewares/

│   ├── models/

│   ├── routes/

│   ├── utils/

│   └── index.js

│

├── ui/

├── .gitignore

└── README.md

```



\## Getting Started



\### Prerequisites



\- Node.js

\- npm

\- MongoDB Atlas account or a local MongoDB instance



\### 1. Clone the repository



```bash

git clone https://github.com/Sumitpathak29/mern-task-manager.git

cd mern-task-manager

```



\### 2. Install backend dependencies



```bash

cd server

npm install

```



\### 3. Install frontend dependencies



Open another terminal:



```bash

cd client

npm install

```



\### 4. Configure environment variables



Create a `.env` file inside the `server` directory.



Use the following configuration:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secure\_jwt\_secret

```



Configure your MongoDB connection string and JWT secret before running the backend.



The project uses Mongoose to connect to MongoDB.



\### 5. Start the backend



From the `server` directory:



```bash

npm run dev

```



\### 6. Start the frontend



From the `client` directory:



```bash

npm run dev

```



Open the local development URL displayed by Vite.



\## Future Improvements



\- Cloud deployment using AWS.

\- Automated testing.

\- Enhanced analytics and reporting.

\- Real-time collaboration.

\- Advanced task filtering and search.



\## Author



\*\*Sumit Pathak\*\*



B.Tech Computer Science and Engineering



\- GitHub: \[Sumitpathak29](https://github.com/Sumitpathak29)



\---



Built with React, Node.js, Express, and MongoDB.

