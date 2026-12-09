import { fireEvent, render, screen } from "@testing-library/react-native";

import { formatCountdown, ResendCountdownButton } from "@/components/ResendCountdownButton";

describe("ResendCountdownButton", () => {
  it("shows the countdown and ignores presses while time remains", async () => {
    const onPress = jest.fn();
    await render(<ResendCountdownButton remainingSeconds={45} onPress={onPress} testID="resend" />);

    expect(screen.getByText("Renvoyer l’e-mail (45 s)")).toBeTruthy();
    expect(screen.getByTestId("resend").props.accessibilityLabel).toBe(
      "Renvoyer l’e-mail, disponible dans 45 secondes",
    );

    await fireEvent.press(screen.getByTestId("resend"));
    expect(onPress).not.toHaveBeenCalled();
  });

  it("calls onPress once the countdown reaches zero", async () => {
    const onPress = jest.fn();
    await render(<ResendCountdownButton remainingSeconds={0} onPress={onPress} testID="resend" />);

    expect(screen.getByText("Renvoyer l’e-mail")).toBeTruthy();
    await fireEvent.press(screen.getByTestId("resend"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("stays inactive when disabled even at zero", async () => {
    const onPress = jest.fn();
    await render(
      <ResendCountdownButton remainingSeconds={0} disabled onPress={onPress} testID="resend" />,
    );

    await fireEvent.press(screen.getByTestId("resend"));
    expect(onPress).not.toHaveBeenCalled();
  });

  it("formats seconds and minutes", () => {
    expect(formatCountdown(9)).toBe("9 s");
    expect(formatCountdown(65)).toBe("1:05");
    expect(formatCountdown(-3)).toBe("0 s");
  });
});
