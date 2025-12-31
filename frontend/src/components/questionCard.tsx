import React from "react";
import type { Question } from "../types";

interface Props {
  question: Question;
  answer: string;
  onAnswerChange: (value: string) => void;
}

const QuestionCard: React.FC<Props> = ({ question, answer, onAnswerChange }) => (
  <div className="question">
    <p>{question.question}</p>
    {question.options.map((option, idx) => (
      <label key={idx} className="option">
        <input
          type="radio"
          name={`question-${question.id}`}
          value={option}
          checked={answer === option}
          onChange={() => onAnswerChange(option)}
        />
        {option}
      </label>
    ))}
  </div>
);

export default QuestionCard;
