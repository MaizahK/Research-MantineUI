import { Group, Button, Text } from "@mantine/core";

export default function AppNavbar({ opened, toggle }) {
  return (
    <Group h="100%" px="md" justify="space-between">
      <Group>
        <Button size="xs" variant="light" onClick={toggle}>
          ☰
        </Button>
        <Text fw={600}>Mini Excel</Text>
      </Group>

      <Group>
        <Button size="xs">Undo</Button>
        <Button size="xs">Redo</Button>
        <Button size="xs" variant="light">
          Export
        </Button>
      </Group>
    </Group>
  );
}
