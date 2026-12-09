import { View } from "react-native";

import { NoticeIcon } from "@/components/NoticeIcon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type ModuleQuizNoticeProps = {
  /** Overrides the canonical sentence (tests only; screens keep the default). */
  message?: string;
  className?: string;
  testID?: string;
};

export const MODULE_QUIZ_MESSAGE = "Ne compte pas dans la maîtrise";

export function ModuleQuizNotice({
  message = MODULE_QUIZ_MESSAGE,
  className,
  testID,
}: ModuleQuizNoticeProps) {
  return (
    <View
      className={cn("flex-row items-center gap-xs self-start", className)}
      accessible
      accessibilityRole="text"
      accessibilityLabel={message}
      testID={testID}
    >
      <NoticeIcon glyph="i" />
      <Text className="text-sm text-muted-foreground" numberOfLines={1}>
        {message}
      </Text>
    </View>
  );
}
