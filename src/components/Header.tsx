import { useContext } from "react";
import { View } from "react-native";
import { SafeAreaInsetsContext } from "react-native-safe-area-context";

import { Button as BaseButton } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type HeaderProps = {
  title: string;
  /** Without it, no back button is rendered. */
  onBack?: () => void;
  backAccessibilityLabel?: string;
  className?: string;
  testID?: string;
};

const HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

/** Provisional chevron drawn with borders (no icon pack chosen yet). */
function BackChevron() {
  return <View className="ml-1 h-3 w-3 rotate-45 border-b-2 border-l-2 border-foreground" />;
}

export function Header({
  title,
  onBack,
  backAccessibilityLabel = "Retour",
  className,
  testID,
}: HeaderProps) {
  const insets = useContext(SafeAreaInsetsContext);

  return (
    <View
      className={cn("border-b border-border bg-background", className)}
      style={{ paddingTop: insets?.top ?? 0 }}
      testID={testID}
    >
      <View className="min-h-14 flex-row items-center px-xs">
        {/* Same width on both sides so the title stays centered. */}
        <View className="w-12">
          {onBack ? (
            <BaseButton
              variant="ghost"
              size="icon"
              className="h-12 w-12 rounded-full sm:h-12 sm:w-12"
              hitSlop={HIT_SLOP}
              onPress={onBack}
              accessibilityRole="button"
              accessibilityLabel={backAccessibilityLabel}
              testID="header-back"
            >
              <BackChevron />
            </BaseButton>
          ) : null}
        </View>
        <Text
          className="flex-1 text-center text-lg font-semibold text-foreground"
          numberOfLines={1}
          accessibilityRole="header"
        >
          {title}
        </Text>
        <View className="w-12" />
      </View>
    </View>
  );
}
