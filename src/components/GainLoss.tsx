import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type GainLossDirection = "up" | "down" | "flat";

export type GainLossProps = {
  /** Already formatted, sign included, e.g. « +12,40 € » or « −3,10 € ». */
  amount: string;
  direction: GainLossDirection;
  /** Also show the word (« hausse »…) next to the amount. */
  showLabel?: boolean;
  className?: string;
  testID?: string;
};

/** Arrow and word carry the meaning; the color token only reinforces it. */
export const GAIN_LOSS_DISPLAY: Record<
  GainLossDirection,
  { arrow: string; label: string; color: string }
> = {
  up: { arrow: "↑", label: "hausse", color: "text-gain" },
  down: { arrow: "↓", label: "baisse", color: "text-loss" },
  flat: { arrow: "→", label: "stable", color: "text-neutral" },
};

/** Displays a change; it never computes a gain. */
export function GainLoss({
  amount,
  direction,
  showLabel = false,
  className,
  testID,
}: GainLossProps) {
  const { arrow, label, color } = GAIN_LOSS_DISPLAY[direction];

  return (
    <View
      className={cn("flex-row items-center gap-xs self-start", className)}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`${label[0].toUpperCase()}${label.slice(1)}, ${amount}`}
      testID={testID}
    >
      <Text className={cn("text-base font-semibold", color)} testID={testID ? `${testID}-arrow` : undefined}>
        {arrow}
      </Text>
      <Text className={cn("text-base font-semibold", color)}>{amount}</Text>
      {showLabel ? <Text className="text-sm text-muted-foreground">{label}</Text> : null}
    </View>
  );
}
