import { render, screen } from "@testing-library/react-native";

import { ModuleQuizNotice } from "@/components/ModuleQuizNotice";

describe("ModuleQuizNotice", () => {
  it("shows « Ne compte pas dans la maîtrise »", async () => {
    await render(<ModuleQuizNotice />);

    expect(screen.getByText("Ne compte pas dans la maîtrise")).toBeTruthy();
  });
});
