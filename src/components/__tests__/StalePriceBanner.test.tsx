import { render, screen } from "@testing-library/react-native";

import { StalePriceBanner } from "@/components/StalePriceBanner";

describe("StalePriceBanner", () => {
  it("shows the text it receives", async () => {
    await render(<StalePriceBanner message="Cours du 3 décembre, peut-être dépassé" />);

    expect(screen.getByText("Cours du 3 décembre, peut-être dépassé")).toBeTruthy();
    expect(screen.getByRole("alert")).toBeTruthy();
  });
});
