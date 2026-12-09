import { Button, type ButtonProps } from "@/components/Button";

export type GoogleButtonProps = Pick<
  ButtonProps,
  "onPress" | "loading" | "disabled" | "className" | "testID"
>;

/** UI only: no Google SDK and no auth call here, the caller wires `onPress`. */
export function GoogleButton(props: GoogleButtonProps) {
  return <Button {...props} variant="secondary" label="Continuer avec Google" />;
}
