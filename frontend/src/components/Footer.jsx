import { Container, Text, Group, Anchor } from '@mantine/core';

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: '20px',
        padding: '20px',
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(8px)',
        borderTop: '1px solid #e9ecef'
      }}
    >
      <Container size="lg">
        <Group justify="space-between" align="center">
          <Text size="sm" c="dimmed">
            Recycling Production Line Manager Selection System
          </Text>

          <Text size="sm" c="dimmed">
            Built with React, Vite, Mantine, Node.js & MySQL
          </Text>

          <Text size="sm">
            © 2026{' '}
            <Anchor
              href="https://github.com/Mihir-1709"
              target="_blank"
            >
              Mihir Modh
            </Anchor>
          </Text>
        </Group>
      </Container>
    </footer>
  );
}
