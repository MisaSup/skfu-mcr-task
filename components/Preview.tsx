import { Image } from "expo-image";
export default function Preview({ uri }: { uri?: string }) {
  return (
    <Image
      style={{ width: "100%", height: "100%" }}
      source={uri ? { uri } : require("../assets/images/background-image.png")}
      contentFit="cover"
    />
  );
}
