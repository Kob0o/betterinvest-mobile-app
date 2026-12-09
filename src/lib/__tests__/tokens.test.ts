import { TEMPORARY_TOKENS, THEME } from "@/lib/tokens";

describe("TEMPORARY_TOKENS", () => {
  it("exposes semantic light and dark color channels", () => {
    expect(TEMPORARY_TOKENS.colorChannels.light.primary).toBeTruthy();
    expect(TEMPORARY_TOKENS.colorChannels.dark.background).toBeTruthy();
    expect(TEMPORARY_TOKENS.radius).toMatch(/rem$/);
    expect(TEMPORARY_TOKENS.spacing.md).toBe("1rem");
    expect(TEMPORARY_TOKENS.typography.base).toBe("1rem");
  });

  it("exposes gain, loss and neutral in both modes", () => {
    for (const mode of ["light", "dark"] as const) {
      const channels = TEMPORARY_TOKENS.colorChannels[mode];
      expect(channels.gain).toBeTruthy();
      expect(channels.loss).toBeTruthy();
      expect(channels.neutral).toBeTruthy();
      expect(THEME[mode].gain).toBe(`hsl(${channels.gain})`);
    }
  });

  it("builds THEME hsl values from the temporary channels", () => {
    expect(THEME.light.background).toBe(
      `hsl(${TEMPORARY_TOKENS.colorChannels.light.background})`,
    );
    expect(THEME.dark.foreground).toBe(
      `hsl(${TEMPORARY_TOKENS.colorChannels.dark.foreground})`,
    );
  });
});
