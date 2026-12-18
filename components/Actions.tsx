import { Button, Host } from '@expo/ui';
import { Pressable, Text } from 'react-native';

type Props = { choose: () => void; accept: () => void };

export default function Actions({ choose, accept }: Props) {
  return (
    <>
      <Pressable onPress={choose} accessibilityRole="button"
        style={{ padding: 14, borderRadius: 12, backgroundColor: '#ffd33d', width: 260 }}>
        <Text style={{ fontSize: 17, textAlign: 'center' }}>Выбрать фото</Text>
      </Pressable>
      <Host matchContents colorScheme="dark">
        <Button label="Использовать это фото" onPress={accept} variant="outlined" />
      </Host>
    </>
  );
}
