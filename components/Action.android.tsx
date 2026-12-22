import { Button } from "@expo/ui/jetpack-compose";
import type { Props } from "./Action";
export default function Action({ label, onPress }: Props) {
  return (
    <Button onPress={onPress} style={{ width: 175, height: 48 }}>
      {label}
    </Button>
  );
}
