"""
Utility script to preview randomly generated candidates.
Does NOT insert into database.
"""

from faker import Faker
import random

fake = Faker()

skills_pool = [
    "Leadership",
    "Lean Manufacturing",
    "Safety Compliance",
    "Sustainability",
    "Crisis Management",
    "Team Motivation"
]

candidates = []

for _ in range(40):
    candidate = {
        "name": fake.name(),
        "experience_years": random.randint(2, 20),
        "skills": ", ".join(random.sample(skills_pool, 3))
    }
    candidates.append(candidate)

for c in candidates:
    print(c)