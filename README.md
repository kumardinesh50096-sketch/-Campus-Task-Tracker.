\# Campus Task Tracker



\## Project Overview

Campus Task Tracker is a MERN stack web application that helps students manage their academic tasks and assignments in one place.



\## Features

\- Add new tasks

\- View all tasks

\- Edit existing tasks

\- Delete tasks

\- Mark tasks as Pending or Completed

\- Set task priority (Low, Medium, High)

\- Set task due dates

\- Store tasks in MongoDB



\## Technologies Used

\- \*\*Frontend:\*\* React.js, CSS, Axios

\- \*\*Backend:\*\* Node.js, Express.js

\- \*\*Database:\*\* MongoDB Atlas

\- \*\*Development Tools:\*\* VS Code, Git, GitHub



\## Project Structure

\- `frontend/` – React user interface

\- `backend/` – Express server, API routes, database model and connection



\## Installation and Setup



\### 1. Clone the repository

```bash

git clone https://github.com/kumardinesh50096-sketch/-Campus-Task-Tracker..git

cd -Campus-Task-Tracker.

```



\### 2. Start the backend

```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder:

```env

MONGO\_URI=your\_mongodb\_connection\_string

PORT=5000

```



Start the backend:

```bash

npm run dev

```



\### 3. Start the frontend

Open another terminal:

```bash

cd frontend

npm install

npm run dev

```



Open the local URL shown by Vite, usually `http://localhost:5173`.



\## API Endpoints

| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/tasks` | Get all tasks |

| POST | `/api/tasks` | Create a task |

| PATCH | `/api/tasks/:id` | Update a task |

| DELETE | `/api/tasks/:id` | Delete a task |



\## Security

Database credentials are stored in environment variables and are not included in the public repository.



\## Testing

The main task workflows include creating, viewing, editing, completing and deleting tasks.



\## CodeZero Usage
### Activity 1: React Frontend Code Review
- **Task:** Reviewed the React frontend using CodeZero.
- **How it helped:** Explained task creation, editing, deletion, and completion.
- **Findings:** Identified frontend improvements such as reopening completed tasks and adding delete confirmation.
- **Independent verification:** Reviewed the React handlers and backend task model.
- **Outcome:** Understood the frontend workflow. No code changes were made.

### Activity 2: Backend API Review
- **Task:** Reviewed the Express.js backend API using CodeZero.
- **How it helped:** Explained GET, POST, PATCH, and DELETE routes.
- **Findings:** Identified validation gaps and error-handling improvements.
- **Independent verification:** Checked backend routes and the Mongoose Task schema.
- **Outcome:** Better understanding of backend API operations. No code changes were made.

### Activity 3: MongoDB and Database Review
- **Task:** Reviewed MongoDB connection and the Mongoose Task model.
- **How it helped:** Explained how tasks are stored, retrieved, updated, and deleted.
- **Findings:** Identified improvements involving connection validation, timestamps, pagination, and input security.
- **Independent verification:** Reviewed the database connection file, Task model, and `.gitignore`.
- **Outcome:** Better understanding of database management. No code changes were made.

### Activity 4: Error Handling Review
- **Task:** Reviewed frontend, backend, and database error handling.
- **How it helped:** Identified possible failures during API requests and task operations.
- **Findings:** Identified generic error messages, incorrect HTTP status codes, missing loading states, and stale UI risks.
- **Independent verification:** Reviewed frontend API calls and backend route handlers.
- **Outcome:** Understood possible failure scenarios and reliability improvements. No code changes were made.

\## Author

Dinesh Kumar K

