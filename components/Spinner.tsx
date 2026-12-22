import { ActivityIndicator } from "react-native";
export default function Spinner() {
  return (
    <ActivityIndicator
      accessibilityLabel="Загрузка"
      size="large"
      color="#006b75"
    />
  );
}
