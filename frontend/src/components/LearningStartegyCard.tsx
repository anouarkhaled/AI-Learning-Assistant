import React from "react";
import type { LearningStrategy } from "../types";

interface Props {
  strategy: LearningStrategy;
}

const LearningStrategyCard: React.FC<Props> = ({ strategy }) => (
  <div className="card strategy">
    <h2>Learning Strategy</h2>
    <p>
      <strong>Decision:</strong>{" "}
      {strategy.decision === "review"
        ? "🔁 Review"
        : strategy.decision === "re_explain"
        ? "🧠 Re-explain"
        : "🚀 Move Forward"}
    </p>
    <p><strong>Reason:</strong> {strategy.reason}</p>

    {strategy.focus_areas.length > 0 && (
      <>
        <h3>Focus Areas</h3>
        <ul>
          {strategy.focus_areas.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </>
    )}

    {strategy.next_actions.length > 0 && (
      <>
        <h3>Next Actions</h3>
        <ul>
          {strategy.next_actions.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </>
    )}
  </div>
);

export default LearningStrategyCard;
