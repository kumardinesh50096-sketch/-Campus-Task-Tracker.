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

Document the actual development activities completed using the CodeZero VS Code extension, including how it helped and how the generated changes were independently tested. Do not claim activities that were not performed.



\## Author

Dinesh Kumar K

