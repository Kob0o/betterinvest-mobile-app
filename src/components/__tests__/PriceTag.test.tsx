import { render, screen } from "@testing-library/react-native";

import { PriceTag } from "@/components/PriceTag";

describe("PriceTag", () => {
  it("shows price, date, source and freshness as given", async () => {
    await render(
      <PriceTag
        price="512,30 €"
        date="6 déc. 2026"
        source="Marketstack"
        freshness="il y a 3 jours"
        testID="price"
      />,
    );

    expect(screen.getByText("512,30 €")).toBeTruthy();
    expect(screen.getByText("6 déc. 2026 · Marketstack")).toBeTruthy();
    expect(screen.getByText("il y a 3 jours")).toBeTruthy();
    expect(screen.getByTestId("price").props.accessibilityLabel).toBe(
      "Cours 512,30 €, au 6 déc. 2026, source Marketstack, il y a 3 jours",
    );
  });
});
