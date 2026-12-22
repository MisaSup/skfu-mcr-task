import type { ComponentRef } from 'react';
import type { View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

export async function savePhoto(photo: ComponentRef<typeof View>) {
  const url = await captureRef(photo, { format: 'jpg', quality: 0.95, result: 'data-uri' });
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sticker-smash.jpeg';
  document.body.appendChild(link);
  link.click();
  link.remove();
}
