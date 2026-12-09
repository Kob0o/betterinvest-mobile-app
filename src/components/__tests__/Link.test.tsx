import { fireEvent, render, screen } from "@testing-library/react-native";

import { Link } from "@/components/Link";

describe("Link", () => {
  it("renders as a link and calls onPress", async () => {
    const onPress = jest.fn();
    await render(<Link label="Mot de passe oublié ?" onPress={onPress} />);

    await fireEvent.press(screen.getByRole("link", { name: "Mot de passe oublié ?" }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("does not call onPress when disabled", async () => {
    const onPress = jest.fn();
    await render(<Link label="Changer d’adresse" onPress={onPress} disabled />);

    await fireEvent.press(screen.getByText("Changer d’adresse"));

    expect(onPress).not.toHaveBeenCalled();
  });
});
