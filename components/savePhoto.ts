import type { View } from "react-native";
import { captureRef } from "react-native-view-shot";
import * as MediaLibrary from "expo-media-library";
export async function savePhoto(view: View) {
  const access = await MediaLibrary.requestPermissionsAsync(true);
  if (!access.granted) throw new Error("Нет доступа к медиатеке");
  const file = await captureRef(view, { format: "png", quality: 1 });
  await MediaLibrary.saveToLibraryAsync(file);
}
