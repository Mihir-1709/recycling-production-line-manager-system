function randomScore(min = 60, max = 95) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function evaluateCandidate(candidate) {

  const crisisPrompt = `
Evaluate crisis management skills for a recycling production line manager.
Experience: ${candidate.experience_years} years
Skills: ${candidate.skills}
Score (0–100):
`;

  const sustainabilityPrompt = `
Evaluate sustainability knowledge for a recycling production line manager.
Experience: ${candidate.experience_years} years
Skills: ${candidate.skills}
Score (0–100):
`;

  const motivationPrompt = `
Evaluate team motivation ability in a production environment.
Experience: ${candidate.experience_years} years
Skills: ${candidate.skills}
Score (0–100):
`;

  return {
    crisis: randomScore(),
    sustainability: randomScore(),
    motivation: randomScore()
  };
}

module.exports = { evaluateCandidate };
