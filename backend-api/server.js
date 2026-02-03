const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '../.env')
});

const requiredVars = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME', 'PORT'];
requiredVars.forEach(v => {
  if (!process.env[v]) {
    console.error(`❌ Missing environment variable: ${v}`);
    process.exit(1);
  }
});

const app = express();
app.use(cors());
app.use(express.json());

const { evaluateCandidate } = require('./aiService');

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error('❌ DB connection failed:', err.message);
    process.exit(1);
  }
  console.log('✅ MySQL connected');
});

app.get('/leaderboard', (req, res) => {
  db.query(
    `SELECT rank_position, name, total_score
     FROM candidate_leaderboard
     ORDER BY rank_position`,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.get('/candidates', (req, res) => {
  db.query(
    `
    SELECT 
      c.id,
      c.name,
      c.experience_years,
      c.skills,
      e.crisis_management_score,
      e.sustainability_score,
      e.team_motivation_score,
      r.total_score,
      r.rank_position
    FROM candidates c
    JOIN evaluations e ON c.id = e.candidate_id
    JOIN rankings r ON c.id = r.candidate_id
    ORDER BY r.rank_position
    `,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.post('/evaluate-all-candidates', async (req, res) => {
  try {
    const [candidates] = await db.promise().query(
      'SELECT * FROM candidates'
    );

    for (const candidate of candidates) {
      const scores = await evaluateCandidate(candidate);
      const total =
        scores.crisis +
        scores.sustainability +
        scores.motivation;

      await db.promise().query(
        `
        INSERT INTO evaluations
        (candidate_id, crisis_management_score, sustainability_score, team_motivation_score)
        VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          crisis_management_score = VALUES(crisis_management_score),
          sustainability_score = VALUES(sustainability_score),
          team_motivation_score = VALUES(team_motivation_score)
        `,
        [
          candidate.id,
          scores.crisis,
          scores.sustainability,
          scores.motivation
        ]
      );

      await db.promise().query(
        `
        INSERT INTO rankings (candidate_id, total_score)
        VALUES (?, ?)
        ON DUPLICATE KEY UPDATE total_score = VALUES(total_score)
        `,
        [candidate.id, total]
      );
    }

    await db.promise().query(`
      UPDATE rankings r
      JOIN (
        SELECT candidate_id,
               ROW_NUMBER() OVER (ORDER BY total_score DESC) AS new_rank
        FROM rankings
      ) ranked
      ON r.candidate_id = ranked.candidate_id
      SET r.rank_position = ranked.new_rank
    `);

    res.json({ message: 'AI evaluation completed successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI evaluation failed' });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${process.env.PORT}`);
});
