import { View } from "react-native";

import { NoticeIcon } from "@/components/NoticeIcon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type TutorSafetyNoticeProps = {
  /** Overrides (tests only; screens keep the defaults). */
  buyAdviceMessage?: string;
  personalDataMessage?: string;
  className?: string;
  testID?: string;
};

export const TUTOR_BUY_ADVICE_MESSAGE = "Le tuteur ne donne jamais de conseil d’achat";
export const TUTOR_PERSONAL_DATA_MESSAGE = "Ne partagez pas de données personnelles";

/** Permanent notice above the tutor chat: both reminders are always visible. */
export function TutorSafetyNotice({
  buyAdviceMessage = TUTOR_BUY_ADVICE_MESSAGE,
  personalDataMessage = TUTOR_PERSONAL_DATA_MESSAGE,
  className,
  testID,
}: TutorSafetyNoticeProps) {
  return (
    <View
      className={cn("gap-xs rounded-md border border-border bg-muted px-md py-sm", className)}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`${buyAdviceMessage}. ${personalDataMessage}.`}
      testID={testID}
    >
      {[buyAdviceMessage, personalDataMessage].map((line) => (
        <View key={line} className="flex-row items-center gap-sm">
          <NoticeIcon glyph="i" />
          <Text className="shrink text-sm font-medium text-foreground">{line}</Text>
        </View>
      ))}
    </View>
  );
}
