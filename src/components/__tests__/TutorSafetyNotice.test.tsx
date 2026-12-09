import { render, screen } from "@testing-library/react-native";

import { TutorSafetyNotice } from "@/components/TutorSafetyNotice";

describe("TutorSafetyNotice", () => {
  it("shows both reminders at the same time", async () => {
    await render(<TutorSafetyNotice />);

    expect(screen.getByText("Le tuteur ne donne jamais de conseil d’achat")).toBeTruthy();
    expect(screen.getByText("Ne partagez pas de données personnelles")).toBeTruthy();
  });
});
