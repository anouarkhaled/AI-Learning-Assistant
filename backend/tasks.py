# tasks.py
from crewai import Task
from agents import (
    business_analyst,
    cdo,
    data_architect,
    data_engineer,
    data_analyst,
    data_scientist,
    ml_engineer
)

def build_tasks(business_goal: str):
    t1 = Task(
        description=f"""
Business goal:
{business_goal}

Translate this into:
- A clear data science problem
- KPIs
- Success criteria
""",
        agent=business_analyst,
        expected_output="Problem definition with KPIs"
    )

    t2 = Task(
        description="""
Review the proposed problem and decide:
- Approved or not
- Risks
- Strategic alignment
""",
        agent=cdo,
        expected_output="Approval decision and feedback"
    )

    t3 = Task(
        description="""
Design the data architecture needed to solve the approved problem.
""",
        agent=data_architect,
        expected_output="Data architecture design"
    )

    t4 = Task(
        description="""
Design ETL pipelines and data preparation steps.
""",
        agent=data_engineer,
        expected_output="ETL and pipeline plan"
    )

    t5 = Task(
        description="""
Perform exploratory data analysis conceptually and list expected insights.
""",
        agent=data_analyst,
        expected_output="Insights and patterns"
    )

    t6 = Task(
        description="""
Propose features, models, and evaluation strategy.
""",
        agent=data_scientist,
        expected_output="Modeling plan"
    )

    t7 = Task(
        description="""
Define deployment, monitoring, and retraining strategy.
""",
        agent=ml_engineer,
        expected_output="Deployment plan"
    )

    return [t1, t2, t3, t4, t5, t6, t7]
