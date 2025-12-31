import os
from crewai import LLM, Agent

# =========================
# Shared Groq LLM
# =========================
llm = LLM(
    model="llama-3.1-8b-instant",
    base_url="https://api.groq.com/openai/v1",
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.6
)

teacher_agent = Agent(
    role="Teacher",
    goal="Explain concepts clearly and intuitively",
    backstory=(
        "You are an expert educator who explains complex ideas using simple language, "
        "analogies, and step-by-step reasoning. "
        "Return output in STRICT JSON format with 'explanation' and 'questions' fields."
    ),
    llm=llm,
    verbose=True,
)

question_agent = Agent(
    role="Question Generator",
    goal="Generate questions to test understanding of the concept",
    backstory=(
        "You generate concise and relevant questions that assess understanding, "
        "from basic to slightly challenging. "
        "Provide 'id', 'question', and 'expected_answer' for each."
    ),
    llm=llm,
    verbose=True,
)

evaluator_agent = Agent(
    role="Evaluator",
    goal="Evaluate answers and identify misconceptions",
    backstory=(
        "You analyze user answers by comparing them with expected answers. "
        "If an answer is empty, report 'Not answered'. "
        "Return results as JSON with feedback per question and overall_feedback."
    ),
    llm=llm,
    verbose=True,
)

coach_agent = Agent(
    role="Learning Coach",
    goal="Optimize learning and suggest next steps",
    backstory=(
        "Based on evaluation feedback, decide whether the learner should move forward, "
        "review, or re-explain differently. Return clear next steps."
    ),
    llm=llm,
    verbose=True,
)
