import type { View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library/legacy';

export async function save(photo: View) {
  const permission = await MediaLibrary.requestPermissionsAsync(true);
  if (!permission.granted) {
    alert('Разреши приложению сохранять фото в галерею');
    return;
  }
  const uri = await captureRef(photo, { format: 'png', quality: 1 });
  await MediaLibrary.saveToLibraryAsync(uri);
  alert('Фото сохранено в галерею');
}
