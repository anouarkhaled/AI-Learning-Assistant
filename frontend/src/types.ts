export interface Step {
  step: string;
  description: string;
  example: string;
}

export interface Explanation {
  text: string;
  analogies: string[];
  steps: Step[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
}

export interface EvaluationResult {
  id: number;
  question: string;
  user_answer: string;
  feedback: string;
  correctness: "Correct" | "Incorrect" | "Not answered";
}

export interface LearningStrategy {
  decision: "review" | "move_forward" | "re_explain";
  reason: string;
  focus_areas: string[];
  next_actions: string[];
}
interface EvaluationResponse {
  results: EvaluationResult[];
  overall_feedback: string;
  decision: "review" | "move_forward" | "re_explain";
  reason: string;
  focus_areas: string[];
  next_actions: string[];
}

