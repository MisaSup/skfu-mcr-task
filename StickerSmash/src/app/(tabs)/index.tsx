import { useRef, useState, type ComponentRef } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

import Button from '@/components/button';
import EditorTools from '@/components/editor-tools';
import EmojiList from '@/components/emoji-list';
import EmojiPicker from '@/components/emoji-picker';
import EmojiSticker from '@/components/emoji-sticker';
import ImageViewer from '@/components/image-viewer';
import { savePhoto } from '@/utils/save-photo';

const placeholder = require('@/assets/images/background-image.png');

export default function HomeScreen() {
  const [selectedImage, setSelectedImage] = useState<string>();

  const [showAppOptions, setShowAppOptions] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [sticker, setSticker] = useState<number>();
  const [frame, setFrame] = useState({ width: 0, height: 0 });

  const photoRef = useRef<ComponentRef<typeof View>>(null);
  const [saving, setSaving] = useState(false);

  async function onSave() {
    if (saving || !photoRef.current) return;
    setSaving(true);
    try {
      await savePhoto(photoRef.current);
    } catch (error) {
      console.warn('StickerSmash', error);
      alert('Не удалось сохранить снимок. Дождитесь загрузки фото и повторите попытку.');
    } finally {
      setSaving(false);
    }
  }

  function reset() {
    setSticker(undefined);
    setSelectedImage(undefined);
    setIsVisible(false);
    setShowAppOptions(false);
  }

  function selectSticker(source: number) {
    setSticker(source);
    setIsVisible(false);
  }

  async function pickImageAsync() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
      if (result.canceled) return;
      setSelectedImage(result.assets[0].uri);
      setShowAppOptions(true);
    } catch {
      alert('Не удалось открыть фото. Проверьте доступ к галерее и попробуйте ещё раз.');
    }
  }

  return (
    <SafeAreaView style={styles.page} edges={['left', 'right', 'top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.editor}>
          <View style={styles.preview}>
            <View
              ref={photoRef}
              collapsable={false}
              style={styles.photo}
              pointerEvents={saving ? 'none' : 'auto'}
              onLayout={({ nativeEvent: { layout } }) =>
                setFrame({ width: layout.width, height: layout.height })}>
              <ImageViewer imgSource={placeholder} selectedImage={selectedImage} />
              {sticker !== undefined && frame.width > 0 && (
                <EmojiSticker key={`${sticker}-${frame.width}`} source={sticker} {...frame} />
              )}
            </View>
          </View>
          {showAppOptions ? (
            <EditorTools onReset={reset} onAdd={() => setIsVisible(true)}
              onSave={onSave} saving={saving} />
          ) : (
            <View style={styles.actions}>
              <Button theme="primary" label="Choose a photo" onPress={pickImageAsync} />
              <Button label="Use this photo" onPress={() => setShowAppOptions(true)} />
            </View>
          )}
        </View>
      </ScrollView>
      <EmojiPicker isVisible={isVisible} onClose={() => setIsVisible(false)}>
        <EmojiList onSelect={selectSticker} />
      </EmojiPicker>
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
  preview: { overflow: 'hidden', borderRadius: 18 },
  photo: { backgroundColor: '#25292e' },
  actions: { gap: 8, alignItems: 'center' },
});
