import { useState } from "react";
import "./App.css";
import type  { Explanation, Question, EvaluationResult, LearningStrategy } from "./types";
import ExplanationCard from "./components/ExplantionCard";
import QuestionCard from "./components/questionCard";
import EvaluationCard from "./components/EvaluationCard";
import LearningStrategyCard from "./components/LearningStartegyCard";

function App() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState<Explanation | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [evaluation, setEvaluation] = useState<EvaluationResult[]>([]);
  const [overallFeedback, setOverallFeedback] = useState("");
  const [learningStrategy, setLearningStrategy] = useState<LearningStrategy | null>(null);
  const [loading, setLoading] = useState(false);

  /* =======================
     Learn
  ======================= */

  const handleLearn = async () => {
    try {
      setLoading(true);
      setEvaluation([]);
      setOverallFeedback("");
      setLearningStrategy(null);
      setAnswers([]);
      setExplanation(null);

      const res = await fetch("http://localhost:8000/learn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      // ✅ Normalize explanation
      setExplanation(
        data.explanation
          ? {
              text: data.explanation.text,
              analogies: data.explanation.analogies ?? [],
              steps: data.explanation.steps ?? [],
            }
          : null
      );

      setQuestions(data.questions ?? []);
      setAnswers(new Array(data.questions?.length || 0).fill(""));
    } catch (err) {
      console.error("Learn error:", err);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     Answer handling
  ======================= */

  const handleAnswerChange = (index: number, value: string) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index] = value;
    setAnswers(updatedAnswers);
  };

  /* =======================
     Submit Answers
  ======================= */

  const handleSubmitAnswers = async () => {
    try {
      const payload = questions.map((q, i) => ({
        id: q.id,
        question: q.question,
        user_answer: answers[i] || "",
      }));

      const res = await fetch("http://localhost:8000/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          answers: payload,
        }),
      });

      const data = await res.json();

      setEvaluation(data.evaluation?.results ?? []);
      setOverallFeedback(data.evaluation?.overall_feedback ?? "");
      // Defensive fallback
      if (typeof data.learning_strategy === "string") {
        setLearningStrategy({
          decision: "review",
          reason: data.learning_strategy,
          focus_areas: [],
          next_actions: [],
        });
      } else {
        setLearningStrategy(data.learning_strategy ?? null);
      }
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  /* =======================
     Render
  ======================= */

return (
    <div className="container">
      <h1>📚 AI Learning Assistant</h1>
      <input placeholder="Enter a topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
      <button onClick={handleLearn} disabled={loading}>{loading ? "Learning..." : "Learn"}</button>

      {explanation && <ExplanationCard explanation={explanation} />}

      {questions.length > 0 && (
        <div className="card">
          <h2>Questions</h2>
          {questions.map((q, i) => (
            <QuestionCard key={q.id} question={q} answer={answers[i]} onAnswerChange={(value) => handleAnswerChange(i, value)} />
          ))}
          <button onClick={handleSubmitAnswers}>Submit Answers</button>
        </div>
      )}

      {evaluation.length > 0 && <EvaluationCard evaluation={evaluation} overallFeedback={overallFeedback} />}

      {learningStrategy && <LearningStrategyCard strategy={learningStrategy} />}
    </div>
  );
}

export default App;
