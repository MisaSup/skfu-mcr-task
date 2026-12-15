import type { View } from "react-native";
import { toPng } from "html-to-image";
export async function savePhoto(view: View) {
  if (!(view instanceof HTMLElement)) throw new Error("Фото ещё не готово");
  const link = document.createElement("a");
  link.href = await toPng(view, { pixelRatio: 2, skipFonts: true });
  link.download = "StickerSmash.png";
  link.click();
}
