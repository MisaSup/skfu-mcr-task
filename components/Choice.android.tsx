import { Host, Button } from "@expo/ui/jetpack-compose";
import type { Props } from "./Action";
export default function Choice({ label, onPress }: Props) {
  return (
    <Host style={{ width: 260, height: 52 }}>
      <Button onPress={onPress}>{label}</Button>
    </Host>
  );
}
