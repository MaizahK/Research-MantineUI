import { TextInput } from "@mantine/core";

export default function FormulaBar({ value, onChange }) {
  return (
    <TextInput
      placeholder="fx"
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      mb="sm"
    />
  );
}
