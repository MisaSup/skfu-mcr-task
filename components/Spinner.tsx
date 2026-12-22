import { ActivityIndicator } from "react-native";
export default function Spinner() {
  return (
    <ActivityIndicator
      size="large"
      color="#c7fc63"
      accessibilityLabel="Загрузка"
    />
  );
}
