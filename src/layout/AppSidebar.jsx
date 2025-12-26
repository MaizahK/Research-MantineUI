import { Stack, Text, Button } from "@mantine/core";

export default function AppSidebar() {
  return (
    <Stack p="md">
      <Text fw={500}>Sheets</Text>
      <Button variant="light">Sheet 1</Button>
      <Button variant="subtle">+ Add Sheet</Button>
    </Stack>
  );
}
