import type { View } from "react-native";
import { toBlob } from "html-to-image";

export async function savePhoto(view: View) {
  if (!(view instanceof HTMLElement)) throw new Error("Фото ещё не готово");
  const file = await toBlob(view, { pixelRatio: 2, skipFonts: true });
  if (!file?.size) throw new Error("Пустое изображение");
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "StickerSmash.png";
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}
