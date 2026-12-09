import { fireEvent, render, screen } from "@testing-library/react-native";

import { Header } from "@/components/Header";

describe("Header", () => {
  it("shows the title and calls onBack", async () => {
    const onBack = jest.fn();
    await render(<Header title="Réglages" onBack={onBack} />);

    expect(screen.getByText("Réglages")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Retour" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it("has no back button without onBack", async () => {
    await render(<Header title="Accueil" />);

    expect(screen.getByText("Accueil")).toBeTruthy();
    expect(screen.queryByTestId("header-back")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
