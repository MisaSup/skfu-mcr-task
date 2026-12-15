import { Image } from "expo-image";
export default function Sticker({ source }: { source: number }) {
  return <Image source={source} style={{ width: 80, height: 80 }} />;
}
