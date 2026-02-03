# ♻️ Recycling Production Line Manager Selection System

A minimal, standalone system to **evaluate, rank, and visualize candidates** for a Recycling Production Line Manager role using **database design, AI-style evaluation, and a modern dashboard**.

---

## 📖 Table of Contents

1. [Problem Statement](#-problem-statement)
2. [System Architecture](#-system-architecture)
3. [Tech Stack](#%EF%B8%8F-tech-stack)
4. [Database Design](#%EF%B8%8F-database-design)
5. [AI Prompting & Evaluation](#-ai-prompting--evaluation)
6. [Auto-Ranking Logic](#-auto-ranking-logic)
7. [Dashboard Features](#-dashboard-features)
8. [API Endpoints](#-api-endpoints)
9. [Environment Variables](#-environment-variables)
10. [How to Run the Project](#%EF%B8%8F-how-to-run-the-project)
11. [Dashboard Preview](#-dashboard-preview)
12. [Design Highlights](#-design-highlights)
13. [Future Enhancements](#-future-enhancements)
14. [Author](#-author)

---

## 📌 Problem Statement

Hiring a production line manager in the recycling industry requires evaluating candidates beyond resumes.  
This system automates candidate assessment based on:

- Crisis management
- Sustainability knowledge
- Team motivation

The goal is to provide a **data-driven and scalable decision-support system** for HR teams.

---

## 🧱 System Architecture

```
Frontend (React + Vite + Mantine UI)
↓
Backend API (Node.js + Express)
↓
MySQL Database
↓
AI Evaluation Service (Mock AI, AI-ready design)
```

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Mantine UI
- CSS
- Fetch API

### Backend
- Node.js
- Express.js
- MySQL (`mysql2`)
- REST APIs

### Database
- MySQL
- Normalized relational schema
- Auto-ranking using SQL window functions

---

## 🗄️ Database Design

### `candidates`
- `id` (Primary Key)
- `name`
- `experience_years`
- `skills`

### `evaluations`
- `candidate_id` (Foreign Key)
- `crisis_management_score`
- `sustainability_score`
- `team_motivation_score`

### `rankings`
- `candidate_id` (Primary Key & Foreign Key)
- `total_score`
- `rank_position`

---

## 🤖 AI Prompting & Evaluation

### Evaluation Dimensions

Each candidate is evaluated on:

1. Crisis Management  
2. Sustainability Knowledge  
3. Team Motivation  

### Prompt Design (Example)

```
Evaluate crisis management skills for a recycling production line manager.
Experience: X years
Skills: Y
Score (0–100):
```

Similar prompts are used for sustainability and team motivation.

---

## 🧠 Mock AI Strategy

As allowed by the assignment, **mock AI responses** are used to generate realistic scores (60–95).

### Why Mock AI?
- Deterministic and repeatable results
- No dependency on unstable external APIs
- Keeps the system AI-ready for future upgrades

The AI evaluation layer is modular and can be replaced with a real AI API without changing database or ranking logic.

---

## 🧮 Auto-Ranking Logic

- **Total Score** = sum of all evaluation scores
- Rankings calculated using SQL window functions:

```sql
ROW_NUMBER() OVER (ORDER BY total_score DESC)
```

The evaluation endpoint is idempotent: re-running updates scores instead of duplicating records.

---

## 📊 Dashboard Features

### 🏆 Leaderboard
- Top 10 ranked candidates
- Automatically sorted
- Displays rank and total score

### 🔥 Skill Heatmap
- Visual comparison of top candidates
- Color-coded scores for each evaluation dimension

### 👤 Candidate Cards
- Candidate profile details
- Skills and experience
- Rank and score
- “Share Candidate” button (HR workflow simulation)

---

## 🚀 API Endpoints

### Fetch Leaderboard
`GET /leaderboard`

### Fetch Candidates
`GET /candidates`

### Run AI Evaluation
`POST /evaluate-all-candidates`

This endpoint is safe to re-run due to UPSERT logic.

---

## 🔐 Environment Variables

Create a `.env` file in the project root:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=recycling_db
PORT=5000
```

---

## ▶️ How to Run the Project

### Backend
```bash
cd backend-api
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 🧪 Workflow Overview

1. Populate database with 40 candidates
2. Run AI evaluation endpoint once
3. Scores are generated and stored
4. Rankings are auto-updated
5. Dashboard reflects live results

---

## 📊 Dashboard Preview

### Full Dashboard
![Dashboard Overview](screenshots/dashboard.png)

### Top 10 Leaderboard
![Leaderboard](screenshots/leaderboard.png)

### Skill Heatmap
![Skill Heatmap](screenshots/skill-heatmap.png)

### Candidate Profile Card
![Candidate Card](screenshots/candidate-card.png)

### AI Evaluation Trigger
![AI Evaluation](screenshots/ai-evaluation.png)

---

## 🌟 Design Highlights

- Clean separation of concerns
- AI-ready modular architecture
- Production-safe backend logic
- Deterministic and scalable evaluation pipeline

---

## 🔮 Future Enhancements

- Integrate real AI APIs
- Add authentication & roles
- Advanced filtering & comparisons
- Export candidate reports

---

## 👤 Author

**Mihir Modh**  
MCA Student  
Full-Stack & Backend Development

---