import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/button';
import ImageViewer from '@/components/image-viewer';

const placeholder = require('@/assets/images/background-image.png');

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.page} edges={['left', 'right', 'top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.editor}>
          <ImageViewer imgSource={placeholder} />
          <View style={styles.actions}>
            <Button theme="primary" label="Choose a photo"
              onPress={() => alert('Вы нажали «Choose a photo».')} />
            <Button label="Use this photo"
              onPress={() => alert('Вы нажали «Use this photo».')} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#25292e' },
  content: {
    flexGrow: 1, alignItems: 'center', justifyContent: 'center',
    paddingTop: Platform.OS === 'web' ? 92 : 20,
    paddingHorizontal: 16, paddingBottom: 28,
  },
  editor: { width: '100%', maxWidth: 320, gap: 32 },
  actions: { gap: 8, alignItems: 'center' },
});
