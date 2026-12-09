import { View } from "react-native";

import { NoticeIcon } from "@/components/NoticeIcon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type StalePriceBannerProps = {
  /** Warning text, written by the caller: this component does not compute the price age. */
  message: string;
  className?: string;
  testID?: string;
};

/** Informs that a price is old; it never blocks the screen. */
export function StalePriceBanner({ message, className, testID }: StalePriceBannerProps) {
  return (
    <View
      className={cn(
        "flex-row items-center gap-sm rounded-md border border-border bg-muted px-md py-sm",
        className,
      )}
      accessible
      accessibilityRole="alert"
      accessibilityLabel={message}
      testID={testID}
    >
      <NoticeIcon glyph="!" />
      <Text className="shrink text-sm font-medium text-foreground">{message}</Text>
    </View>
  );
}
