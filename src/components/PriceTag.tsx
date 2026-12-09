import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type PriceTagProps = {
  /** Already formatted, e.g. « 512,30 € ». Shown as is. */
  price: string;
  /** Already formatted, e.g. « 6 déc. 2026 ». */
  date: string;
  /** Data provider, e.g. « Marketstack ». */
  source: string;
  /** Already formatted age, e.g. « il y a 3 jours ». */
  freshness: string;
  className?: string;
  testID?: string;
};

/** Displays a price and where it comes from; no rounding, no conversion. */
export function PriceTag({ price, date, source, freshness, className, testID }: PriceTagProps) {
  return (
    <View
      className={cn("gap-xs", className)}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Cours ${price}, au ${date}, source ${source}, ${freshness}`}
      testID={testID}
    >
      <Text className="text-2xl font-semibold text-foreground">{price}</Text>
      <Text className="text-sm text-muted-foreground">
        {date} · {source}
      </Text>
      <Text className="text-xs text-muted-foreground">{freshness}</Text>
    </View>
  );
}
