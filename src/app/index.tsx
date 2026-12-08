import { View } from "react-native";

import { BrandTitle } from "@/components/BrandTitle";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-6 bg-background px-6">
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
    </View>
  );
}
