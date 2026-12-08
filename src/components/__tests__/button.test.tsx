import { render, screen } from "@testing-library/react-native";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

describe("Button", () => {
  it("renders a Reusables button with NativeWind classes", async () => {
    await render(
      <Button testID="example-button">
        <Text>Continue</Text>
      </Button>,
    );

    expect(screen.getByTestId("example-button")).toBeTruthy();
    expect(screen.getByText("Continue")).toBeTruthy();
  });
});
