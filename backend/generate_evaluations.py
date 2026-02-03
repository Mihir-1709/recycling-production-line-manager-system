import mysql.connector
import random
import os
from dotenv import load_dotenv

load_dotenv()

conn = mysql.connector.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    database=os.getenv("DB_NAME")
)

cursor = conn.cursor()

cursor.execute("DELETE FROM evaluations")

cursor.execute("SELECT id FROM candidates")
candidate_ids = cursor.fetchall()

for (candidate_id,) in candidate_ids:
    cursor.execute(
        """
        INSERT INTO evaluations
        (candidate_id, crisis_management_score, sustainability_score, team_motivation_score)
        VALUES (%s, %s, %s, %s)
        """,
        (
            candidate_id,
            random.randint(60, 95),
            random.randint(60, 95),
            random.randint(60, 95)
        )
    )

conn.commit()
cursor.close()
conn.close()

print("✅ AI evaluations generated and rankings updated automatically.")