import { ActivityIndicator } from "react-native";
export default function Spinner() {
  return (
    <ActivityIndicator
      size="large"
      color="#f97316"
      accessibilityLabel="Загрузка"
    />
  );
}
