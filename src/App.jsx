import { AppShell } from "@mantine/core";
import { useState } from "react";
import AppNavbar from "./layout/AppNavbar";
import AppSidebar from "./layout/AppSidebar";
import SpreadsheetPage from "./components/SpreadsheetPage";

export default function App() {
  const [opened, setOpened] = useState(true);
  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 220, breakpoint: "sm", collapsed: { desktop: !opened }}}
      padding="md"
    >
      <AppShell.Header>
        <AppNavbar  opened={opened} toggle={() => setOpened(!opened)} />
      </AppShell.Header>

      <AppShell.Navbar>
        <AppSidebar />
      </AppShell.Navbar>

      <AppShell.Main>
        <SpreadsheetPage />
      </AppShell.Main>
    </AppShell>
  );
}
