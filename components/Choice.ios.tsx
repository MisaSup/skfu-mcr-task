import { Host, Button } from "@expo/ui/swift-ui";
import type { Props } from "./Action";
export default function Choice({ label, onPress }: Props) {
  return (
    <Host style={{ width: 260, height: 52 }}>
      <Button label={label} onPress={onPress} />
    </Host>
  );
}
