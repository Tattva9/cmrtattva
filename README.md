# College AI Assistant MVP

This project is a starter template for a college website with an AI assistant chatbot.

## Features
- College website pages (home/about/departments/contact)
- Chat widget for student questions
- Backend chat API (`POST /api/chat`)
- FAQ retrieval engine (RAG-style retrieval)
- Optional OpenAI response generation when `OPENAI_API_KEY` is configured

## Tech stack
- Node.js + Express
- Vanilla HTML/CSS/JS frontend
- JSON-based FAQ knowledge base

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file:
   ```bash
   copy .env.example .env
   ```
3. Add your key in `.env` (optional):
   - `OPENAI_API_KEY=...`
4. Start server:
   ```bash
   npm start
   ```
5. Open:
   - `http://localhost:5000`

## Deploy (Render Only)
This app can run fully on Render because the Express server serves the frontend from `public/`.

### 1) Create a Render Web Service
- Create a new **Web Service** from this repo (Render will pick up `render.yaml`).
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/health`

### 2) Set environment variables
- `ADMIN_PASSWORD` (required for `/admin`)
- `OPENAI_API_KEY` (optional, for AI answers)
- `GOOGLE_CLIENT_ID` (optional, for Google login)

### Notes on data persistence
- Render free instances are ephemeral. Files under `data/` and uploads in `public/downloads` & `public/logos` reset on redeploy.
- If you need persistence, add a Render disk and/or ask me to move uploads/data to a persistent path.

## API
- `GET /health`
- `GET /api/faqs`
- `POST /api/chat`
  ```json
  { "question": "What is CSE first year fee?" }
  ```

## Next improvements
- Admin login + FAQ CRUD dashboard
- Upload FAQs from CSV/PDF
- Database (PostgreSQL/MongoDB) instead of JSON file
- Student login and chat history
- Fine-grained role-based access
