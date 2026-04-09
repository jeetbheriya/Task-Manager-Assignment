# Task Manager - MERN Stack

A simple, functional Task Manager built as part of a Full Stack Developer Technical Assignment.

## Features
- **Core:** Create, View, Update status, and Delete tasks.
- **Bonus:** Filter tasks (All, Active, Completed).
- **Bonus:** Edit task titles.
- **Bonus:** Persistent storage with MongoDB.
- **Bonus:** Docker orchestration.
- **Bonus:** Backend unit tests.

## Tech Stack
- **Frontend:** React.js, Axios, CSS3.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (via Mongoose).
- **Testing:** Jest, Supertest.
- **Containerization:** Docker, Docker Compose.

## How to Run

### 1. Using Docker (Recommended)
Ensure you have Docker and Docker Compose installed.
```bash
docker-compose up --build
```
The application will be available at `http://localhost:3000`.

### 2. Manual Setup
#### Backend
1. `cd backend`
2. `npm install`
3. Ensure MongoDB is running on `localhost:27017` or set `MONGODB_URI` in `.env`.
4. `npm start` (Runs on port 5000)

#### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start` (Runs on port 3000)

## Running Tests
To run the backend unit tests:
```bash
cd backend
npm test
```

## Assumptions & Trade-offs
- **Styling:** Kept intentionally simple and clean as per instructions.
- **Serving Frontend:** In the Docker setup, the React build is served using `busybox httpd` for simplicity.
- **State Management:** Used React's built-in `useState` and `useEffect` as the app's complexity didn't require Redux or Context API.
