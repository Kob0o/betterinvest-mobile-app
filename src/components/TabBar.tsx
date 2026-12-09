import { useContext } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaInsetsContext } from "react-native-safe-area-context";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type TabKey = "home" | "modules" | "portfolio" | "profile";

export type TabBarProps = {
  selected: TabKey;
  onSelect: (key: TabKey) => void;
  className?: string;
  testID?: string;
};

export const TABS: readonly { key: TabKey; label: string }[] = [
  { key: "home", label: "Accueil" },
  { key: "modules", label: "Modules" },
  { key: "portfolio", label: "Portefeuille" },
  { key: "profile", label: "Profil" },
];

/**
 * Provisional neutral shapes drawn with Views (no icon pack chosen yet).
 * The selected tab gets filled shapes, the others outlines.
 */
function TabIcon({ tab, selected }: { tab: TabKey; selected: boolean }) {
  const line = selected ? "border-foreground" : "border-muted-foreground";
  const fill = selected ? "bg-foreground" : "bg-transparent";
  const solid = selected ? "bg-foreground" : "bg-muted-foreground";

  switch (tab) {
    case "home":
      return <View className={cn("h-5 w-5 rounded-md border-2", line, fill)} />;
    case "modules":
      return (
        <View className="h-5 w-5 flex-row flex-wrap justify-between gap-y-1">
          {[0, 1, 2, 3].map((i) => (
            <View key={i} className={cn("h-2 w-2 rounded-sm border-2", line, fill)} />
          ))}
        </View>
      );
    case "portfolio":
      return (
        <View className="h-5 w-5 flex-row items-end justify-between">
          <View className={cn("h-2 w-1 rounded-sm", solid)} />
          <View className={cn("h-3.5 w-1 rounded-sm", solid)} />
          <View className={cn("h-5 w-1 rounded-sm", solid)} />
        </View>
      );
    case "profile":
      return (
        <View className="h-5 w-5 items-center justify-between">
          <View className={cn("h-2 w-2 rounded-full border-2", line, fill)} />
          <View className={cn("h-2 w-4 rounded-t-full border-2 border-b-0", line, fill)} />
        </View>
      );
  }
}

/** Visual only: the parent owns the selected tab and the navigation. */
export function TabBar({ selected, onSelect, className, testID }: TabBarProps) {
  // Works with or without a SafeAreaProvider (tests, previews).
  const insets = useContext(SafeAreaInsetsContext);

  return (
    <View
      className={cn("flex-row border-t border-border bg-background", className)}
      style={{ paddingBottom: insets?.bottom ?? 0 }}
      accessibilityRole="tablist"
      testID={testID}
    >
      {TABS.map(({ key, label }) => {
        const isSelected = key === selected;

        return (
          <Pressable
            key={key}
            onPress={() => onSelect(key)}
            className="min-h-14 flex-1 items-center justify-center gap-xs pb-sm pt-md active:bg-accent"
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: isSelected }}
            testID={`tab-${key}`}
          >
            {/* Shape indicator on top of the active tab, on top of the color change. */}
            <View
              className={cn(
                "absolute top-0 h-1 w-8 rounded-b-full",
                isSelected ? "bg-foreground" : "bg-transparent",
              )}
            />
            <TabIcon tab={key} selected={isSelected} />
            <Text
              className={cn(
                "text-xs",
                isSelected ? "font-bold text-foreground" : "font-normal text-muted-foreground",
              )}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
