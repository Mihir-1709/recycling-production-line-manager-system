CREATE DATABASE IF NOT EXISTS recycling_hr;
USE recycling_hr;

-- Candidates table
CREATE OR REPLACE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    experience_years INT NOT NULL,
    skills TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Evaluations table
CREATE OR REPLACE TABLE evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT,
    crisis_management_score INT CHECK (crisis_management_score BETWEEN 0 AND 100),
    sustainability_score INT CHECK (sustainability_score BETWEEN 0 AND 100),
    team_motivation_score INT CHECK (team_motivation_score BETWEEN 0 AND 100),
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

-- Rankings table
CREATE OR REPLACE TABLE rankings (
    candidate_id INT PRIMARY KEY,
    total_score INT,
    rank_position INT,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

CREATE INDEX idx_evaluations_candidate ON evaluations(candidate_id);
CREATE INDEX idx_rankings_total_score ON rankings(total_score DESC);

-- Views for easier data retrieval
SELECT * FROM rankings ORDER BY rank_position;
CREATE VIEW candidate_leaderboard AS
    SELECT 
        c.id,
        c.name,
        c.experience_years,
        c.skills,
        r.total_score,
        r.rank_position
    FROM
        candidates c
            JOIN
        rankings r ON c.id = r.candidate_id
    ORDER BY r.rank_position;
SELECT * FROM candidate_leaderboard LIMIT 10;


DELIMITER $$

CREATE PROCEDURE recalculate_ranks()
BEGIN
    SET @rank := 0;

    UPDATE rankings r
    JOIN (
        SELECT candidate_id,
               (@rank := @rank + 1) AS new_rank
        FROM rankings
        ORDER BY total_score DESC
    ) ranked
    ON r.candidate_id = ranked.candidate_id
    SET r.rank_position = ranked.new_rank;
END$$

DELIMITER ;

DELIMITER $$

CREATE TRIGGER trg_eval_after_insert
AFTER INSERT ON evaluations
FOR EACH ROW
BEGIN
    DECLARE total INT;

    SET total =
        NEW.crisis_management_score +
        NEW.sustainability_score +
        NEW.team_motivation_score;

    INSERT INTO rankings (candidate_id, total_score)
    VALUES (NEW.candidate_id, total)
    ON DUPLICATE KEY UPDATE
        total_score = total;

    CALL recalculate_ranks();
END$$

DELIMITER ;

DELIMITER $$

CREATE TRIGGER trg_eval_after_update
AFTER UPDATE ON evaluations
FOR EACH ROW
BEGIN
    DECLARE total INT;

    SET total =
        NEW.crisis_management_score +
        NEW.sustainability_score +
        NEW.team_motivation_score;

    UPDATE rankings
    SET total_score = total
    WHERE candidate_id = NEW.candidate_id;

    CALL recalculate_ranks();
END$$

DELIMITER ;