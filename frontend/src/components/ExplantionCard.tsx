import React from "react";
import type { Explanation } from "../types";

interface Props {
  explanation: Explanation;
}

const ExplanationCard: React.FC<Props> = ({ explanation }) => (
  <div className="card">
    <h2>Explanation</h2>
    <p>{explanation.text}</p>

    {explanation.analogies?.length > 0 && (
      <>
        <h3>Analogies</h3>
        <ul>
          {explanation.analogies.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </>
    )}

    {explanation.steps?.length > 0 && (
      <>
        <h3>Steps</h3>
        {explanation.steps.map((s, i) => (
          <div key={i} className="step">
            <p><strong>{s.step}</strong></p>
            <p>{s.description}</p>
            <p><em>Example: {s.example}</em></p>
          </div>
        ))}
      </>
    )}
  </div>
);

export default ExplanationCard;
