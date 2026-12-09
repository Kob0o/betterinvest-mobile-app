import { fireEvent, render, screen } from "@testing-library/react-native";

import { GoogleButton } from "@/components/GoogleButton";

describe("GoogleButton", () => {
  it("shows « Continuer avec Google » and calls onPress once", async () => {
    const onPress = jest.fn();
    await render(<GoogleButton onPress={onPress} />);

    await fireEvent.press(screen.getByText("Continuer avec Google"));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
