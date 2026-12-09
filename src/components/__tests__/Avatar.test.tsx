import { fireEvent, render, screen } from "@testing-library/react-native";

import { Avatar } from "@/components/Avatar";

describe("Avatar", () => {
  it("renders the initials without an image", async () => {
    await render(<Avatar initials="ts" accessibilityLabel="Photo de profil" testID="avatar" />);

    expect(screen.getByText("TS")).toBeTruthy();
    expect(screen.queryByTestId("avatar-image")).toBeNull();
    expect(screen.getByLabelText("Photo de profil")).toBeTruthy();
  });

  it("renders the image when a source is given", async () => {
    await render(
      <Avatar
        initials="TS"
        imageUrl="https://example.com/avatar.png"
        accessibilityLabel="Photo de profil"
        testID="avatar"
      />,
    );

    expect(screen.getByTestId("avatar-image").props.source).toEqual({
      uri: "https://example.com/avatar.png",
    });
    expect(screen.queryByText("TS")).toBeNull();
  });

  it("falls back to the initials when the image fails", async () => {
    await render(
      <Avatar
        initials="TS"
        imageUrl="https://example.com/broken.png"
        accessibilityLabel="Photo de profil"
        testID="avatar"
      />,
    );

    await fireEvent(screen.getByTestId("avatar-image"), "error");

    expect(screen.getByText("TS")).toBeTruthy();
  });
});
