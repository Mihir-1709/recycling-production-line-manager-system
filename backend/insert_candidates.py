import mysql.connector
from faker import Faker
import random
import os
from dotenv import load_dotenv

load_dotenv()

fake = Faker()

skills_pool = [
    "Leadership",
    "Lean Manufacturing",
    "Safety Compliance",
    "Sustainability",
    "Crisis Management",
    "Team Motivation"
]

conn = mysql.connector.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    database=os.getenv("DB_NAME")
)

cursor = conn.cursor()

cursor.execute("DELETE FROM candidates")

for _ in range(40):
    name = fake.name()
    experience = random.randint(2, 20)
    skills = ", ".join(random.sample(skills_pool, 3))

    cursor.execute(
        """
        INSERT INTO candidates (name, experience_years, skills)
        VALUES (%s, %s, %s)
        """,
        (name, experience, skills)
    )

conn.commit()
cursor.close()
conn.close()

print("✅ 40 candidates inserted successfully.")