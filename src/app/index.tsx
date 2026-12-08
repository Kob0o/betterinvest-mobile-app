import { Link } from "expo-router";
import { View } from "react-native";

import { BrandTitle } from "@/components/BrandTitle";
import { Button, buttonTextVariants, buttonVariants } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-md bg-background px-lg">
      <BrandTitle />
      <Text variant="muted" className="text-center">
        React Native Reusables + NativeWind example
      </Text>
      <Button testID="reusables-example-button">
        <Text>Continue</Text>
      </Button>
      <Button variant="outline" disabled testID="reusables-example-button-disabled">
        <Text>Disabled</Text>
      </Button>
      <Link
        href="/tokens-preview"
        className={cn(buttonVariants({ variant: "secondary" }))}
        testID="open-tokens-preview"
      >
        <Text className={buttonTextVariants({ variant: "secondary" })}>Tokens preview</Text>
      </Link>
    </View>
  );
}
