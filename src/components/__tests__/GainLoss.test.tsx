import { render, screen } from "@testing-library/react-native";

import { GainLoss, type GainLossDirection } from "@/components/GainLoss";

const CASES: [GainLossDirection, string, string, string][] = [
  ["up", "+12,40 €", "↑", "Hausse, +12,40 €"],
  ["down", "−3,10 €", "↓", "Baisse, −3,10 €"],
  ["flat", "0,00 €", "→", "Stable, 0,00 €"],
];

describe("GainLoss", () => {
  it.each(CASES)(
    "shows the amount and a distinct arrow and label for %s",
    async (direction, amount, arrow, a11y) => {
      await render(<GainLoss direction={direction} amount={amount} testID="gl" />);

      expect(screen.getByText(amount)).toBeTruthy();
      expect(screen.getByTestId("gl-arrow")).toHaveTextContent(arrow);
      expect(screen.getByLabelText(a11y)).toBeTruthy();
    },
  );

  it("can show the word next to the amount", async () => {
    await render(<GainLoss direction="down" amount="−3,10 €" showLabel />);

    expect(screen.getByText("baisse")).toBeTruthy();
  });
});
