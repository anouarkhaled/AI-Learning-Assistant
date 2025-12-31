from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schema import LearnRequest, SubmitRequest, Answer
from crew import create_evaluation_crew, create_learning_crew
import json

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# Endpoints
# ----------------------------
@app.post("/learn")
async def learn_concept(req: LearnRequest):
    crew = create_learning_crew(req.topic)
    output = crew.kickoff()  # run teacher task

    print(f"type of output: {type(output)}")

    # ✅ SAFELY extract CrewOutput
    raw_output = (
        output.raw if hasattr(output, "raw")
        else output.final_answer if hasattr(output, "final_answer")
        else str(output)
    )

    # ✅ Parse JSON
    try:
        data = raw_output if isinstance(raw_output, dict) else json.loads(raw_output)
        explanation = data.get("explanation", {})
        questions = [
            {
                "id": q["id"],
                "question": q["question"],
                "options": q.get("options", [])
            }
            for q in data.get("questions", [])
        ]
    except Exception as e:
        print("JSON parsing error:", e)
        explanation = {}
        questions = []

    return {
        "explanation": explanation,
        "questions": questions
    }



@app.post("/submit")
async def submit_answers(req: SubmitRequest):
    # Convert answers to list of dicts for Crew
    answers_list = [a.dict() for a in req.answers]

    # Run Crew with evaluator + coach
    try:
        crew = create_evaluation_crew(req.topic, user_answers=answers_list)
        output = crew.kickoff()
    except Exception as e:
        return {"error": f"Failed to run Crew: {str(e)}"}

    # Extract outputs for each agent safely
    raw_output = (
        output.raw if hasattr(output, "raw")
        else output.final_answer if hasattr(output, "final_answer")
        else str(output)
    )
    try:
        data = raw_output if isinstance(raw_output, dict) else json.loads(raw_output)
        evaluator_data = data.get("results", {})
        coach_data = data.get("learning_strategy", {})
    except Exception as e:
        print("JSON parsing error:", e)
        evaluator_data = {}
        coach_data = {}

    return {
        "topic": req.topic,
        "evaluation": evaluator_data,
        "learning_strategy": coach_data
    }