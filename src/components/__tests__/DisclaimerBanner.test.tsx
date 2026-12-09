import { render, screen } from "@testing-library/react-native";

import { DisclaimerBanner } from "@/components/DisclaimerBanner";

describe("DisclaimerBanner", () => {
  it("shows the educational sentence", async () => {
    await render(<DisclaimerBanner variant="educational" />);

    expect(screen.getByText("Contenu éducatif, pas un conseil")).toBeTruthy();
  });

  it("shows the fictional money sentence", async () => {
    await render(<DisclaimerBanner variant="fictionalMoney" />);

    expect(
      screen.getByText("C’est un entraînement avec de l’argent fictif, pas du trading réel"),
    ).toBeTruthy();
    expect(screen.queryByText("Contenu éducatif, pas un conseil")).toBeNull();
  });

  it.each(["educational", "fictionalMoney"] as const)(
    "keeps the %s sentence as text in the prominent density",
    async (variant) => {
      await render(<DisclaimerBanner variant={variant} density="prominent" testID="banner" />);

      const banner = screen.getByTestId("banner");
      expect(banner.props.accessibilityLabel).toBeTruthy();
      expect(screen.getByText(banner.props.accessibilityLabel)).toBeTruthy();
    },
  );

  it("accepts a message override", async () => {
    await render(<DisclaimerBanner variant="educational" message="Texte de test" />);

    expect(screen.getByText("Texte de test")).toBeTruthy();
  });
});
