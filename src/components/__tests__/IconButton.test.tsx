import { fireEvent, render, screen } from "@testing-library/react-native";

import { IconButton } from "@/components/IconButton";
import { Text } from "@/components/ui/text";

describe("IconButton", () => {
  it("exposes its accessibility label", async () => {
    await render(<IconButton icon={<Text>×</Text>} accessibilityLabel="Fermer" onPress={jest.fn()} />);

    expect(screen.getByLabelText("Fermer")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Fermer" })).toBeTruthy();
  });

  it("calls onPress, but not when disabled", async () => {
    const onPress = jest.fn();
    const { rerender } = await render(
      <IconButton icon={<Text>×</Text>} accessibilityLabel="Fermer" onPress={onPress} testID="icon" />,
    );

    await fireEvent.press(screen.getByTestId("icon"));
    expect(onPress).toHaveBeenCalledTimes(1);

    await rerender(
      <IconButton
        icon={<Text>×</Text>}
        accessibilityLabel="Fermer"
        onPress={onPress}
        disabled
        testID="icon"
      />,
    );
    await fireEvent.press(screen.getByTestId("icon"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
