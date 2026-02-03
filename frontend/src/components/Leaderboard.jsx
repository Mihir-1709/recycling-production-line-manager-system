import { Paper, Title, Table, Badge, Center } from '@mantine/core';

export default function Leaderboard({ data = [] }) {
  return (
    <Paper
      radius="xl"
      p="xl"
      shadow="lg"
      style={{
        maxWidth: 700,
        margin: '0 auto'
      }}
    >
      <Title order={4} ta="center" mb="lg">
        🏆 Top 10 Candidates
      </Title>

      <Center>
        <Table
          striped
          highlightOnHover
          withColumnBorders
          style={{ width: '100%' }}
        >
          <thead>
            <tr>
              <th style={{ textAlign: 'center', width: 80 }}>Rank</th>
              <th style={{ textAlign: 'center' }}>Candidate</th>
              <th style={{ textAlign: 'center', width: 100 }}>Score</th>
            </tr>
          </thead>

          <tbody>
            {data.slice(0, 10).map(c => (
              <tr key={c.id}>
                <td style={{ textAlign: 'center' }}>
                  <Badge
                    size="lg"
                    color={c.rank_position === 1 ? 'yellow' : 'blue'}
                  >
                    #{c.rank_position}
                  </Badge>
                </td>

                <td style={{ textAlign: 'center', fontWeight: 600 }}>
                  {c.name}
                </td>

                <td style={{ textAlign: 'center', fontWeight: 700 }}>
                  {c.total_score}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Center>
    </Paper>
  );
}
