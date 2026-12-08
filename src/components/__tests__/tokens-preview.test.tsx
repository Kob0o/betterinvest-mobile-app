import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";

import { TokensPreview } from "@/components/TokensPreview";

describe("TokensPreview", () => {
  it("toggles between light and dark working token surfaces", async () => {
    await render(<TokensPreview />);

    expect(screen.getByText("Light working tokens")).toBeTruthy();

    fireEvent.press(screen.getByTestId("tokens-preview-toggle"));

    await waitFor(() => {
      expect(screen.getByText("Dark working tokens")).toBeTruthy();
    });
  });
});
