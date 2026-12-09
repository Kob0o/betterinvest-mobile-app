import { Button, type ButtonProps } from "@/components/Button";

export type ResendCountdownButtonProps = Pick<
  ButtonProps,
  "onPress" | "loading" | "className" | "testID"
> & {
  /** Seconds left before a new send is allowed; driven by the caller. */
  remainingSeconds: number;
  disabled?: boolean;
};

const LABEL = "Renvoyer l’e-mail";

/** "45 s" under a minute, "1:05" above. */
export function formatCountdown(totalSeconds: number): string {
  const seconds = Math.max(0, Math.ceil(totalSeconds));
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Displays the resend delay only; it never talks to the server. */
export function ResendCountdownButton({
  remainingSeconds,
  disabled = false,
  ...props
}: ResendCountdownButtonProps) {
  const waiting = remainingSeconds > 0;

  return (
    <Button
      {...props}
      variant="secondary"
      disabled={disabled || waiting}
      label={waiting ? `${LABEL} (${formatCountdown(remainingSeconds)})` : LABEL}
      accessibilityLabel={
        waiting
          ? `${LABEL}, disponible dans ${Math.ceil(remainingSeconds)} secondes`
          : undefined
      }
    />
  );
}
