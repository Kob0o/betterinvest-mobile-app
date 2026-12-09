import { fireEvent, render, screen } from "@testing-library/react-native";

import { TabBar, type TabKey } from "@/components/TabBar";

describe("TabBar", () => {
  it("shows the four tab labels", async () => {
    await render(<TabBar selected="home" onSelect={jest.fn()} />);

    for (const label of ["Accueil", "Modules", "Portefeuille", "Profil"]) {
      expect(screen.getByText(label)).toBeTruthy();
    }
    expect(screen.getAllByRole("tab")).toHaveLength(4);
  });

  it.each<[TabKey, string]>([
    ["home", "Accueil"],
    ["portfolio", "Portefeuille"],
  ])("exposes %s as the only selected tab", async (key, label) => {
    await render(<TabBar selected={key} onSelect={jest.fn()} />);

    const selected = screen.getAllByRole("tab", { selected: true });
    expect(selected).toHaveLength(1);
    expect(selected[0].props.accessibilityLabel).toBe(label);
  });

  it("passes the pressed key to onSelect", async () => {
    const onSelect = jest.fn();
    await render(<TabBar selected="home" onSelect={onSelect} />);

    await fireEvent.press(screen.getByRole("tab", { name: "Modules" }));
    await fireEvent.press(screen.getByRole("tab", { name: "Profil" }));

    expect(onSelect).toHaveBeenNthCalledWith(1, "modules");
    expect(onSelect).toHaveBeenNthCalledWith(2, "profile");
  });
});
