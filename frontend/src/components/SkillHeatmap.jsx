import { Paper, Title, Center, px } from '@mantine/core';
import '../heatmap.css';

function heatClass(score) {
  if (score >= 85) return 'heat-high';
  if (score >= 70) return 'heat-medium';
  return 'heat-low';
}

export default function SkillHeatmap({ candidates }) {
  return (
    <Paper shadow="md" radius="md" p="lg">
  <Title order={4} ta="center" mb="lg">
    🔥 Skill Heatmap (Top 10)
  </Title>

    <div className="legend">
    <div className="legend-item">
        <span className="heat-cell heat-high">85+</span>
        <small>Strong</small>
    </div>

    <div className="legend-item">
        <span className="heat-cell heat-medium">70–84</span>
        <small>Average</small>
    </div>

    <div className="legend-item">
        <span className="heat-cell heat-low">&lt;70</span>
        <small>Needs Improvement</small>
    </div>
    </div>

  {/* Grid wrapper */}
  <div className="heatmap-grid-wrapper">
    <div className="heatmap-grid">
      <div></div>
      <div className="header">Crisis</div>
      <div className="header">Sustainability</div>
      <div className="header">Motivation</div>

      {candidates.slice(0, 10).map(c => (
        <div key={c.id} style={{ display: 'contents' }}>
          <div className="name">{c.name}</div>
          <div className={`heat-cell ${heatClass(c.crisis_management_score)}`}>
            {c.crisis_management_score}
          </div>
          <div className={`heat-cell ${heatClass(c.sustainability_score)}`}>
            {c.sustainability_score}
          </div>
          <div className={`heat-cell ${heatClass(c.team_motivation_score)}`}>
            {c.team_motivation_score}
          </div>
        </div>
      ))}
    </div>
  </div>
  </Paper>
  );
}