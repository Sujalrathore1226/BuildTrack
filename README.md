# BuildTrack – Construction Project Management Platform

BuildTrack is a MERN stack-based construction project management platform designed to manage construction operations from a centralized dashboard.

## Features

- User authentication with JWT
- Project management
- Task management
- Workforce management
- Material and inventory management
- Attendance tracking
- Procurement management
- Expense tracking
- Site progress monitoring
- Dashboard with project statistics and analytics

## Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- React Router
- Axios
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt.js

## Project Structure


BUILD TRACK/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── Pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md


## Installation

Clone the repository:

bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd "BUILD TRACK"


Install backend dependencies:

bash
cd backend
npm install


Install frontend dependencies:

bash
cd ../frontend
npm install


## Environment Variables

Create a `.env` file inside the backend folder:

env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Configure the frontend API base URL to point to the deployed backend.

## Running Locally

Backend:

bash
cd backend
npm run dev


Frontend:

bash
cd frontend
npm run dev


## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Project Purpose

BuildTrack aims to simplify construction project operations through centralized project tracking, workforce coordination, inventory management, expense monitoring, and site progress updates.
