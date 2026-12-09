import { Pressable, type GestureResponderEvent } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type LinkProps = {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  accessibilityHint?: string;
  className?: string;
  testID?: string;
};

const HIT_SLOP = { top: 12, bottom: 12, left: 8, right: 8 };

/**
 * Inline text action ("Mot de passe oublié ?", CGU…). Not Expo Router's `Link`:
 * the caller decides what a press does.
 */
export function Link({
  label,
  onPress,
  disabled = false,
  accessibilityHint,
  className,
  testID,
}: LinkProps) {
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      hitSlop={HIT_SLOP}
      accessibilityRole="link"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      className={cn("group self-start", disabled && "opacity-50", className)}
      testID={testID}
    >
      <Text
        className={cn(
          "text-base font-medium underline",
          disabled ? "text-muted-foreground no-underline" : "text-primary group-active:opacity-70",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
