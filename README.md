# AI-Based Employee Performance Analytics & Recommendation System

## Tech Stack
- MongoDB, Express.js, React, Node.js (MERN)
- Tailwind CSS
- OpenRouter AI Integration

## Features
- JWT Authentication
- Employee CRUD Operations
- Analytics Dashboard
- AI-Powered Promotion & Training Insights

## Local Development Setup

1. **Clone the repository** (if not already done).

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   - Rename `.env.example` to `.env` or edit the existing `.env`.
   - Add your `MONGO_URI`, `JWT_SECRET`, and `OPENROUTER_API_KEY`.
   - Run the backend: `npm run dev`

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```
   - Run the frontend: `npm run dev`

4. Access the app at `http://localhost:5173`

## Deployment (Render)
This project is deployment-ready via `render.yaml`.
Just connect your GitHub repository to Render and it will automatically provision the Node web service and static static site based on the blueprint.
