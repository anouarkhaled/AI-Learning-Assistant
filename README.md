# 📚 AI Learning Assistant

**AI-powered Learning Assistant** – Full-stack application demonstrating AI-driven learning, evaluation, and guidance.

---

## 🔹 Overview

This project showcases:

- AI-based **concept explanations** with analogies and step-by-step guidance
- **Interactive questions** for testing understanding
- **Automated evaluation** of user answers with detailed feedback
- **Adaptive learning strategies** based on performance
- Multi-agent architecture: **Teacher**, **Evaluator**, **Coach**

**Key Skills Demonstrated:**
- Full-stack development with **React + TypeScript** (frontend) and **FastAPI + Python** (backend)
- AI orchestration with multiple agents (CrewAI)
- JSON-based structured data handling
- Clean, modular architecture
- User-centric interactive design

---

## ⚡ Features

- Beginner-friendly explanations
- Per-question feedback and overall evaluation
- AI-generated personalized learning strategies
- Clear UI to track progress and next steps

---

## 🛠️ Tech Stack

**Frontend:** React, TypeScript, CSS  
**Backend:** FastAPI, Python, Pydantic, CrewAI  

---

## 🏗️ Structure

backend/
  agents.py
  crew.py
  main.py
  memory.json
  requirements.txt
  schema.py
  tasks.py
frontend/
  package.json
  src/
    components/
      AnswerForm.tsx
      LearnForm.tsx
      ResultBox.tsx
    App.tsx
    main.tsx
```
---

## 🎯 Learning Flow

1. User enters a topic
2. Teacher agent explains the concept & generates questions
3. User answers the questions
4. Evaluator agent grades answers and provides feedback
5. Coach agent recommends next learning steps

---

## 🚀 Run Locally

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
add your GROQ_API key to .env file .
uvicorn main:app --reload
Frontend
bash
cd frontend
npm install
npm run dev