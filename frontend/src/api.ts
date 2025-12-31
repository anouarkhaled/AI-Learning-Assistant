// src/api.ts
const API_URL = "http://127.0.0.1:8000";

export async function learnConcept(concept: string) {
  const res = await fetch(`${API_URL}/learn`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ concept }),
  });
  return res.json();
}

export async function submitAnswers(concept: string, user_answer: string) {
  const res = await fetch(`${API_URL}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ concept, user_answer }),
  });
  return res.json();
}

export async function getMemory() {
  const res = await fetch(`${API_URL}/memory`);
  return res.json();
}
