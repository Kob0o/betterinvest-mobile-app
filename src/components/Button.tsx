import { useRef, useState } from "react";
import { ActivityIndicator, type GestureResponderEvent } from "react-native";

import { Button as BaseButton } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "text" | "destructive";

export type ButtonProps = {
  label: string;
  /** Return a promise to keep the button locked until the action settles. */
  onPress: (event: GestureResponderEvent) => void | Promise<unknown>;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  /** Spoken while `loading` is true. */
  loadingAccessibilityLabel?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  className?: string;
  testID?: string;
};

const BASE_VARIANT = {
  primary: "default",
  secondary: "secondary",
  text: "ghost",
  destructive: "destructive",
} as const;

// Semantic tokens only: the Reusables destructive text is a raw `text-white`.
const LABEL_CLASS: Record<ButtonVariant, string> = {
  primary: "text-primary-foreground",
  secondary: "text-secondary-foreground",
  text: "text-primary",
  destructive: "text-destructive-foreground",
};

export function Button({
  label,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
  loadingAccessibilityLabel,
  accessibilityLabel,
  accessibilityHint,
  className,
  testID,
}: ButtonProps) {
  // A ref, not state: a second tap in the same frame must already see the lock.
  const pendingRef = useRef(false);
  const [pending, setPending] = useState(false);

  const busy = loading || pending;
  const inactive = disabled || busy;
  const name = accessibilityLabel ?? label;

  function handlePress(event: GestureResponderEvent) {
    if (inactive || pendingRef.current) return;

    const result = onPress(event);
    if (!(result instanceof Promise)) return;

    pendingRef.current = true;
    setPending(true);
    result
      .catch(() => {
        // The caller owns error handling; the button only needs to unlock.
      })
      .finally(() => {
        pendingRef.current = false;
        setPending(false);
      });
  }

  return (
    <BaseButton
      variant={BASE_VARIANT[variant]}
      size="lg"
      className={cn("min-h-12", className)}
      disabled={inactive}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={busy ? (loadingAccessibilityLabel ?? `${name}, chargement en cours`) : name}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy }}
      testID={testID}
    >
      {busy ? (
        <ActivityIndicator
          size="small"
          className={LABEL_CLASS[variant]}
          testID={testID ? `${testID}-spinner` : undefined}
        />
      ) : null}
      <Text className={cn("text-base font-semibold", LABEL_CLASS[variant])}>{label}</Text>
    </BaseButton>
  );
}
