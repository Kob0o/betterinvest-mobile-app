import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type ModuleStatus = "locked" | "available" | "inProgress" | "mastered";

export type StatusPillProps = {
  status: ModuleStatus;
  className?: string;
  testID?: string;
};

export const STATUS_LABELS: Record<ModuleStatus, string> = {
  locked: "Verrouillé",
  available: "Disponible",
  inProgress: "En cours",
  mastered: "Maîtrisé",
};

/*
 * Generic tokens for now; swap them for status tokens once the charter is set.
 * Each status also differs by icon shape and label, never by color alone.
 */
const STATUS_CLASS: Record<ModuleStatus, { container: string; content: string; iconFill: string; iconBorder: string }> = {
  locked: {
    container: "bg-muted",
    content: "text-muted-foreground",
    iconFill: "bg-muted-foreground",
    iconBorder: "border-muted-foreground",
  },
  available: {
    container: "border border-border bg-background",
    content: "text-foreground",
    iconFill: "bg-foreground",
    iconBorder: "border-foreground",
  },
  inProgress: {
    container: "bg-secondary",
    content: "text-secondary-foreground",
    iconFill: "bg-secondary-foreground",
    iconBorder: "border-secondary-foreground",
  },
  mastered: {
    container: "bg-primary",
    content: "text-primary-foreground",
    iconFill: "bg-primary-foreground",
    iconBorder: "border-primary-foreground",
  },
};

/** Provisional neutral shapes: square, ring, half-filled ring, check. */
function StatusIcon({ status }: { status: ModuleStatus }) {
  const { iconFill: background, iconBorder: border } = STATUS_CLASS[status];

  switch (status) {
    case "locked":
      return <View className={cn("h-2.5 w-2.5 rounded-none", background)} />;
    case "available":
      return <View className={cn("h-3 w-3 rounded-full border-2", border)} />;
    case "inProgress":
      return (
        <View className={cn("h-3 w-3 flex-row overflow-hidden rounded-full border-2", border)}>
          <View className={cn("w-1/2", background)} />
        </View>
      );
    case "mastered":
      return (
        <View
          className={cn("mb-0.5 h-2.5 w-1.5 rotate-45 border-b-2 border-r-2", border)}
        />
      );
  }
}

export function StatusPill({ status, className, testID }: StatusPillProps) {
  const styles = STATUS_CLASS[status];
  const label = STATUS_LABELS[status];

  return (
    <View
      className={cn(
        "flex-row items-center gap-xs self-start rounded-full px-sm py-xs",
        styles.container,
        className,
      )}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Statut : ${label}`}
      testID={testID}
    >
      <View className="h-3 w-3 items-center justify-center" testID={testID ? `${testID}-icon` : undefined}>
        <StatusIcon status={status} />
      </View>
      <Text className={cn("text-xs font-semibold", styles.content)}>{label}</Text>
    </View>
  );
}
