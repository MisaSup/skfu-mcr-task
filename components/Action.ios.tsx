import { Button, Host } from "@expo/ui/swift-ui";
import type { Props } from "./Action";
export default function Action({ label, onPress }: Props) {
  return (
    <Host matchContents>
      <Button onPress={onPress} variant="borderedProminent">
        {label}
      </Button>
    </Host>
  );
}
