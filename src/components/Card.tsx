import type { ReactNode } from "react";
import { View, type ViewProps } from "react-native";

import { cn } from "@/lib/utils";

export type CardProps = {
  children: ReactNode;
  className?: string;
  testID?: string;
} & Pick<ViewProps, "accessibilityLabel" | "accessibilityRole">;

/** Plain container: padding, radius and border all come from tokens. */
export function Card({ children, className, testID, ...a11y }: CardProps) {
  return (
    <View
      className={cn("gap-sm rounded-lg border border-border bg-card p-md", className)}
      testID={testID}
      {...a11y}
    >
      {children}
    </View>
  );
}
