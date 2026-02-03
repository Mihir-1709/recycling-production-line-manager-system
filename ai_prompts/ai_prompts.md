# AI Evaluation Prompts – Recycling Production Line Manager

The following prompts are designed to evaluate candidates for a Recycling Production Line Manager role.  
Each prompt returns a numerical score (0–100) based on defined evaluation criteria.

These prompts are used by the backend AI evaluation service to generate
structured numerical scores for each candidate and are compatible with
both mock AI responses and real AI APIs.

---

## 1. Crisis Management Evaluation Prompt

**Prompt:**

You are an AI-powered HR evaluation assistant.

Evaluate the candidate’s ability to handle operational crises in a recycling production line, such as equipment failure, safety incidents, supply chain disruption, or workforce shortages.

Consider:
- Decision-making under pressure
- Safety prioritization
- Problem-solving approach
- Leadership during emergencies

Return a **single integer score between 0 and 100**, where:
- 90–100: Excellent crisis handling skills
- 70–89: Adequate and reliable
- Below 70: Needs improvement

Candidate Profile:
- Experience: {{experience_years}} years
- Skills: {{skills}}

Return only the score.

---

## 2. Sustainability Knowledge Evaluation Prompt

**Prompt:**

You are an AI sustainability expert.

Evaluate the candidate’s knowledge of sustainability practices relevant to recycling operations.

Consider:
- Waste reduction strategies
- Environmental regulations
- Process optimization for sustainability
- Awareness of circular economy principles

Return a **single integer score between 0 and 100**, where:
- 90–100: Strong sustainability expertise
- 70–89: Moderate understanding
- Below 70: Limited knowledge

Candidate Profile:
- Experience: {{experience_years}} years
- Skills: {{skills}}

Return only the score.

---

## 3. Team Motivation Evaluation Prompt

**Prompt:**

You are an HR leadership assessment assistant.

Evaluate the candidate’s ability to motivate and manage production line workers.

Consider:
- Communication skills
- Conflict resolution
- Team engagement
- Leadership style

Return a **single integer score between 0 and 100**, where:
- 90–100: Highly motivating leader
- 70–89: Competent team manager
- Below 70: Needs improvement

Candidate Profile:
- Experience: {{experience_years}} years
- Skills: {{skills}}

## Scoring Philosophy
Scores are intended to reflect practical, real-world decision-making
ability rather than theoretical knowledge alone. Higher scores indicate
strong leadership readiness for a production-scale recycling environment.

Return only the score.