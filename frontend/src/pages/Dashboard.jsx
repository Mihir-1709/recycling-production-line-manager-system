import { useEffect, useState } from 'react';
import { Container, Paper, Title, Text, Space } from '@mantine/core';
import Leaderboard from '../components/leaderboard';
import SkillHeatmap from '../components/SkillHeatmap';
import CandidateCard from '../components/CandidateCard';
import Footer from '../components/footer';

export default function Dashboard() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/candidates')
      .then(res => res.json())
      .then(data => setCandidates(data));
  }, []);

  return (
    <Container size="xl" mt="xl">
            
        <Title align="center" order={1}>
          Recycling Manager Candidate Dashboard
        </Title>

      <div className="section">
        <Leaderboard data={candidates} />
      </div>

      <div className="section">
        <SkillHeatmap candidates={candidates} />
      </div>

      <div className="section">
        <Title order={3} mb="lg">
          👤 Top Candidate Profiles
        </Title>
        {candidates.slice(0, 3).map(c => (
          <CandidateCard key={c.id} candidate={c} />
        ))}

      <Footer />
      </div>
    </Container>
  );
}
