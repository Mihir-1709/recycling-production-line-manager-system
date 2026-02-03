import { Paper, Text, Group, Button, Badge } from '@mantine/core';

export default function CandidateCard({ candidate }) {
  const shareCandidate = () => {
    const summary = `
Candidate: ${candidate.name}
Rank: ${candidate.rank_position}
Experience: ${candidate.experience_years} years
Skills: ${candidate.skills}
Scores:
Crisis: ${candidate.crisis_management_score}
Sustainability: ${candidate.sustainability_score}
Motivation: ${candidate.team_motivation_score}
`;

    navigator.clipboard.writeText(summary);
    alert(`Candidate ${candidate.name} shared with HR team`);
  };

  return (
    <Paper
      radius="lg"
      shadow="md"
      mb="lg"
      p="xl"
      style={{
        maxWidth: 900,
        margin: 'auto',
      }}
    >
      <Group position="apart" mb="sm">
        <Text fw={700} size="lg">
          #{candidate.rank_position} {candidate.name}
        </Text>

        <Badge color="blue" size="lg">
          {candidate.experience_years} yrs
        </Badge>
      </Group>

      <Text size="sm" mb="xs">
        <strong>Skills:</strong> {candidate.skills}
      </Text>

      <Text size="sm" mb="md">
        <strong>Crisis:</strong> {candidate.crisis_management_score} &nbsp;|&nbsp;
        <strong>Sustainability:</strong> {candidate.sustainability_score} &nbsp;|&nbsp;
        <strong>Motivation:</strong> {candidate.team_motivation_score}
      </Text>

      <Button
        variant="light"
        color="blue"
        style={{ marginTop: '20px', display: 'block', marginLeft: 'auto', marginRight: 'auto'}}
        onClick={shareCandidate}
      >
        Share Candidate
      </Button>
    </Paper>
  );
}
