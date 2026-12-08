import { useState } from "react";
import { Pressable, Text as RNText, View } from "react-native";

import { Text } from "@/components/ui/text";

/**
 * Minimal preview: swap light / dark working tokens without rebuilding components.
 * Values come from semantic classes (`bg-background`, `text-foreground`, …).
 */
export function TokensPreview() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const isDark = mode === "dark";

  return (
    <View className="flex-1 bg-secondary" testID="tokens-preview-root">
      <View
        className={`flex-1 justify-center gap-md px-lg ${isDark ? "dark" : ""}`}
        testID="tokens-preview-surface"
      >
        <View className="gap-sm rounded-lg border border-border bg-background p-lg">
          <Text className="text-2xl font-semibold text-foreground">
            {isDark ? "Dark working tokens" : "Light working tokens"}
          </Text>
          <Text className="text-sm text-muted-foreground">
            Temporary neutrals from TEMPORARY_TOKENS — not a design track.
          </Text>
          <View className="mt-sm flex-row gap-sm">
            <View className="h-10 flex-1 items-center justify-center rounded-md bg-primary">
              <Text className="text-sm text-primary-foreground">primary</Text>
            </View>
            <View className="h-10 flex-1 items-center justify-center rounded-md bg-muted">
              <Text className="text-sm text-muted-foreground">muted</Text>
            </View>
            <View className="h-10 flex-1 items-center justify-center rounded-md bg-destructive">
              <Text className="text-sm text-destructive-foreground">destructive</Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            className="mt-md h-10 items-center justify-center rounded-md border border-border bg-card"
            onPress={() => setMode((current) => (current === "dark" ? "light" : "dark"))}
            testID="tokens-preview-toggle"
          >
            <RNText className="text-sm font-medium text-foreground">
              {`Switch to ${isDark ? "light" : "dark"}`}
            </RNText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
