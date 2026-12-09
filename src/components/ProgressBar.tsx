import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type ProgressBarProps = {
  /** 0 to 100; out-of-range values are clamped. */
  value: number;
  /** What is progressing, e.g. « Progression de la leçon ». */
  accessibilityLabel?: string;
  /** Show « 40 % » next to the bar. */
  showValue?: boolean;
  className?: string;
  testID?: string;
};

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round(Math.min(100, Math.max(0, value)));
}

export function ProgressBar({
  value,
  accessibilityLabel = "Progression",
  showValue = false,
  className,
  testID,
}: ProgressBarProps) {
  const percent = clampPercent(value);
  const text = `${percent} %`;

  return (
    <View
      className={cn("flex-row items-center gap-sm", className)}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: percent, text }}
      testID={testID}
    >
      <View className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
        <View
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
          testID={testID ? `${testID}-fill` : undefined}
        />
      </View>
      {showValue ? (
        <Text className="min-w-10 text-right text-sm font-medium text-muted-foreground">{text}</Text>
      ) : null}
    </View>
  );
}
