import { render, screen } from "@testing-library/react-native";

import { Badge } from "@/components/Badge";

describe("Badge", () => {
  it("shows « Éligible PEA » when that label is passed", async () => {
    await render(<Badge label="Éligible PEA" />);

    expect(screen.getByText("Éligible PEA")).toBeTruthy();
  });
});
