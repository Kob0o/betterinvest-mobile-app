import { render, screen } from "@testing-library/react-native";

import { clampPercent, ProgressBar } from "@/components/ProgressBar";

describe("ProgressBar", () => {
  it.each([0, 40, 100])("exposes %i as an accessibility value and as text", async (value) => {
    await render(<ProgressBar value={value} showValue testID="bar" />);

    const bar = screen.getByRole("progressbar");
    expect(bar.props.accessibilityValue).toEqual({
      min: 0,
      max: 100,
      now: value,
      text: `${value} %`,
    });
    expect(screen.getByText(`${value} %`)).toBeTruthy();
    expect(screen.getByTestId("bar-fill").props.style).toEqual(
      expect.objectContaining({ width: `${value}%` }),
    );
  });

  it("keeps the accessibility value without visible text", async () => {
    await render(<ProgressBar value={40} accessibilityLabel="Progression de la leçon" />);

    const bar = screen.getByLabelText("Progression de la leçon");
    expect(bar.props.accessibilityValue.now).toBe(40);
    expect(screen.queryByText("40 %")).toBeNull();
  });

  it("clamps out-of-range values", () => {
    expect(clampPercent(-10)).toBe(0);
    expect(clampPercent(140)).toBe(100);
    expect(clampPercent(Number.NaN)).toBe(0);
    expect(clampPercent(39.6)).toBe(40);
  });
});
