import { render, screen } from "@testing-library/react-native";

import { Card } from "@/components/Card";
import { Text } from "@/components/ui/text";

describe("Card", () => {
  it("renders its children", async () => {
    await render(
      <Card testID="card">
        <Text>Les bases de l’ETF</Text>
        <Text>Module 1</Text>
      </Card>,
    );

    expect(screen.getByTestId("card")).toBeTruthy();
    expect(screen.getByText("Les bases de l’ETF")).toBeTruthy();
    expect(screen.getByText("Module 1")).toBeTruthy();
  });
});
