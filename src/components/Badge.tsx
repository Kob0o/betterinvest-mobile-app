import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type BadgeVariant = "neutral";

export type BadgeProps = {
  /** Short label, e.g. « Éligible PEA ». */
  label: string;
  variant?: BadgeVariant;
  className?: string;
  testID?: string;
};

const VARIANT_CLASS: Record<BadgeVariant, { container: string; label: string }> = {
  neutral: { container: "bg-secondary", label: "text-secondary-foreground" },
};

export function Badge({ label, variant = "neutral", className, testID }: BadgeProps) {
  const styles = VARIANT_CLASS[variant];

  return (
    <View
      className={cn("self-start rounded-full px-sm py-xs", styles.container, className)}
      testID={testID}
    >
      <Text className={cn("text-xs font-medium", styles.label)}>{label}</Text>
    </View>
  );
}
