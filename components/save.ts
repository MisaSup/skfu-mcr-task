import * as Library from "expo-media-library";
import { captureRef } from "react-native-view-shot";
import type { View } from "react-native";
export async function save(view: View) {
  const permission = await Library.requestPermissionsAsync(true);
  if (!permission.granted) throw Error("Permission denied");
  const uri = await captureRef(view, { format: "png", quality: 1 });
  await Library.saveToLibraryAsync(uri);
}
