import { useState } from "react";
import { Image, View } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export type AvatarSize = "sm" | "md" | "lg";

export type AvatarProps = {
  /** Shown when there is no image or when it fails to load. */
  initials: string;
  imageUrl?: string;
  /** Who this is, e.g. « Photo de profil de Théo ». */
  accessibilityLabel: string;
  size?: AvatarSize;
  className?: string;
  testID?: string;
};

const SIZE_CLASS: Record<AvatarSize, { container: string; text: string }> = {
  sm: { container: "h-8 w-8", text: "text-xs" },
  md: { container: "h-12 w-12", text: "text-base" },
  lg: { container: "h-20 w-20", text: "text-2xl" },
};

export function Avatar({
  initials,
  imageUrl,
  accessibilityLabel,
  size = "md",
  className,
  testID,
}: AvatarProps) {
  // Remember which URL failed, so a new URL gets a fresh attempt.
  const [failedUrl, setFailedUrl] = useState<string>();

  const showImage = Boolean(imageUrl) && failedUrl !== imageUrl;
  const sizes = SIZE_CLASS[size];

  return (
    <View
      className={cn(
        "items-center justify-center overflow-hidden rounded-full bg-muted",
        sizes.container,
        className,
      )}
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      {showImage ? (
        <Image
          source={{ uri: imageUrl }}
          className="h-full w-full"
          onError={() => setFailedUrl(imageUrl)}
          testID={testID ? `${testID}-image` : undefined}
        />
      ) : (
        <Text className={cn("font-semibold text-muted-foreground", sizes.text)}>
          {initials.slice(0, 2).toUpperCase()}
        </Text>
      )}
    </View>
  );
}
