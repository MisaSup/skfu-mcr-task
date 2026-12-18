import domToImage from 'dom-to-image';
import type { View } from 'react-native';

export async function save(photo: View) {
  const link = document.createElement('a');
  link.download = 'sticker.png';
  link.href = await domToImage.toPng(photo as unknown as HTMLElement);
  link.click();
}
