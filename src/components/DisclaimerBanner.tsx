import { View } from "react-native";

import { NoticeIcon } from "@/components/NoticeIcon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type DisclaimerVariant = "educational" | "fictionalMoney";
export type DisclaimerDensity = "compact" | "prominent";

export type DisclaimerBannerProps = {
  variant: DisclaimerVariant;
  density?: DisclaimerDensity;
  /** Overrides the canonical sentence (tests only; screens keep the default). */
  message?: string;
  className?: string;
  testID?: string;
};

/** Canonical sentences from the screens: do not soften or lengthen them. */
export const DISCLAIMER_MESSAGES: Record<DisclaimerVariant, string> = {
  educational: "Contenu éducatif, pas un conseil",
  fictionalMoney: "C’est un entraînement avec de l’argent fictif, pas du trading réel",
};

export function DisclaimerBanner({
  variant,
  density = "compact",
  message,
  className,
  testID,
}: DisclaimerBannerProps) {
  const text = message ?? DISCLAIMER_MESSAGES[variant];
  const prominent = density === "prominent";

  return (
    <View
      className={cn(
        "flex-row items-center bg-muted",
        prominent
          ? "gap-sm rounded-lg border-2 border-foreground p-md"
          : "gap-xs self-start rounded-md px-sm py-xs",
        className,
      )}
      accessible
      accessibilityRole="text"
      accessibilityLabel={text}
      testID={testID}
    >
      <NoticeIcon glyph="i" size={prominent ? "md" : "sm"} />
      <Text
        className={cn(
          "shrink text-foreground",
          prominent ? "text-base font-semibold" : "text-xs font-medium",
        )}
      >
        {text}
      </Text>
    </View>
  );
}
