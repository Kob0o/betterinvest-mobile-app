import { render, screen } from "@testing-library/react-native";

import { StatusPill, type ModuleStatus } from "@/components/StatusPill";

const CASES: [ModuleStatus, string][] = [
  ["locked", "Verrouillé"],
  ["available", "Disponible"],
  ["inProgress", "En cours"],
  ["mastered", "Maîtrisé"],
];

describe("StatusPill", () => {
  it.each(CASES)("shows the label and an icon for %s", async (status, label) => {
    await render(<StatusPill status={status} testID="pill" />);

    expect(screen.getByText(label)).toBeTruthy();
    expect(screen.getByLabelText(`Statut : ${label}`)).toBeTruthy();
    expect(screen.getByTestId("pill-icon")).toBeTruthy();
  });
});
