import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type NoticeIconProps = {
  /** "i" for information, "!" for a warning. */
  glyph: "i" | "!";
  size?: "sm" | "md";
};

/** Provisional neutral glyph in a ring, shared by the banners (no icon pack yet). */
export function NoticeIcon({ glyph, size = "sm" }: NoticeIconProps) {
  return (
    <View
      className={cn(
        "items-center justify-center rounded-full border-foreground",
        size === "sm" ? "h-4 w-4 border" : "h-6 w-6 border-2",
      )}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <Text
        className={cn(
          "font-bold leading-none text-foreground",
          size === "sm" ? "text-[10px]" : "text-sm",
        )}
      >
        {glyph}
      </Text>
    </View>
  );
}
