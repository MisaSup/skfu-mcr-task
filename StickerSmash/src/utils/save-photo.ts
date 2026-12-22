import { Asset, requestPermissionsAsync } from 'expo-media-library';
import type { ComponentRef } from 'react';
import type { View } from 'react-native';
import { captureRef, releaseCapture } from 'react-native-view-shot';

export async function savePhoto(photo: ComponentRef<typeof View>) {
  const permission = await requestPermissionsAsync(true, ['photo']);
  if (!permission.granted) {
    alert('Чтобы сохранить снимок, разрешите приложению добавлять фото в настройках устройства.');
    return;
  }

  const uri = await captureRef(photo, { format: 'jpg', quality: 0.95, result: 'tmpfile' });
  try {
    await Asset.create(uri);
    alert('Снимок сохранён в галерее.');
  } finally {
    releaseCapture(uri);
  }
}
