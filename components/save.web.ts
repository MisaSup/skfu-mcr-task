import domtoimage from "dom-to-image";
import type { View } from "react-native";
export async function save(view: View) {
  const link = document.createElement("a");
  link.download = "sticker.png";
  link.href = await domtoimage.toPng(view as unknown as HTMLElement);
  link.click();
}
