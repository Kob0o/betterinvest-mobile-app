import type { ReactNode } from "react";
import type { GestureResponderEvent } from "react-native";

import { Button as BaseButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type IconButtonProps = {
  /** The icon element; it inherits no color, so pass a token class on it. */
  icon: ReactNode;
  /** Required: an icon alone says nothing to a screen reader. */
  accessibilityLabel: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: "ghost" | "secondary";
  disabled?: boolean;
  accessibilityHint?: string;
  className?: string;
  testID?: string;
};

// 48 × 48 visible target plus hitSlop, above the 44 pt / 48 dp guidelines.
const HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  variant = "ghost",
  disabled = false,
  accessibilityHint,
  className,
  testID,
}: IconButtonProps) {
  return (
    <BaseButton
      variant={variant}
      size="icon"
      className={cn("h-12 w-12 rounded-full sm:h-12 sm:w-12", className)}
      hitSlop={HIT_SLOP}
      disabled={disabled}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      testID={testID}
    >
      {icon}
    </BaseButton>
  );
}
