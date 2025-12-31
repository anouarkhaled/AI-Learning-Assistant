import React from "react";
import type { EvaluationResult } from "../types";
interface Props {
  evaluation: EvaluationResult[];
  overallFeedback: string;
}

const EvaluationCard: React.FC<Props> = ({ evaluation, overallFeedback }) => (
  <div className="card feedback">
    <h2>Evaluation</h2>

    {evaluation.map((e) => (
      <div key={e.id} className="evaluation-item">
        <p>
          <strong>Q{e.id}:</strong> {e.question}{" "}
          <span
            style={{
              color:
                e.correctness === "Correct"
                  ? "green"
                  : e.correctness === "Incorrect"
                  ? "red"
                  : "gray",
              fontWeight: "bold",
            }}
          >
            {e.correctness === "Correct"
              ? "✅"
              : e.correctness === "Incorrect"
              ? "❌"
              : "⚪"}
          </span>
        </p>
        <p><strong>Your answer:</strong> {e.user_answer || "—"}</p>
        <p><strong>Feedback:</strong> {e.feedback}</p>
      </div>
    ))}

    {overallFeedback && (
      <p><strong>Overall Feedback:</strong> {overallFeedback}</p>
    )}
  </div>
);

export default EvaluationCard;
