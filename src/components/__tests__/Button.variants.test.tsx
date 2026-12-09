import { act, fireEvent, render, screen } from "@testing-library/react-native";

import { Button, type ButtonVariant } from "@/components/Button";

const VARIANTS: ButtonVariant[] = ["primary", "secondary", "text", "destructive"];

describe("Button", () => {
  it.each(VARIANTS)("renders its label for the %s variant", async (variant) => {
    await render(<Button variant={variant} label={`Label ${variant}`} onPress={jest.fn()} />);

    expect(screen.getByText(`Label ${variant}`)).toBeTruthy();
  });

  it("calls onPress once on a press", async () => {
    const onPress = jest.fn();
    await render(<Button label="Continuer" onPress={onPress} testID="btn" />);

    await fireEvent.press(screen.getByTestId("btn"));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("ignores presses while loading and says so to assistive tech", async () => {
    const onPress = jest.fn();
    await render(<Button label="Continuer" loading onPress={onPress} testID="btn" />);

    const button = screen.getByTestId("btn");
    await fireEvent.press(button);
    await fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
    expect(button.props.accessibilityState).toEqual({ disabled: true, busy: true });
    expect(button.props.accessibilityLabel).toBe("Continuer, chargement en cours");
    expect(screen.getByTestId("btn-spinner")).toBeTruthy();
  });

  it("does not call onPress when disabled", async () => {
    const onPress = jest.fn();
    await render(<Button label="Continuer" disabled onPress={onPress} testID="btn" />);

    await fireEvent.press(screen.getByTestId("btn"));

    expect(onPress).not.toHaveBeenCalled();
    expect(screen.getByTestId("btn").props.accessibilityState).toEqual({
      disabled: true,
      busy: false,
    });
  });

  it("stays locked until a returned promise settles", async () => {
    let resolve: () => void = () => {};
    const onPress = jest.fn(
      () =>
        new Promise<void>((r) => {
          resolve = r;
        }),
    );
    await render(<Button label="Envoyer" onPress={onPress} testID="btn" />);

    const button = screen.getByTestId("btn");
    await fireEvent.press(button);
    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolve();
    });
    await fireEvent.press(screen.getByTestId("btn"));
    expect(onPress).toHaveBeenCalledTimes(2);
  });
});
