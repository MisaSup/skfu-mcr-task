import type { ImageSource } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import Button from '@/components/button';
import { AddStickerButton } from '@/components/circle-button';
import { StickerGallery } from '@/components/emoji-list';
import { StickerSheet } from '@/components/emoji-picker';
import { StickerOverlay } from '@/components/emoji-sticker';
import { ActionIconButton } from '@/components/icon-button';
import ImageViewer from '@/components/image-viewer';

const defaultCanvas = require('@/assets/images/background-image.png');

export default function HomeTab() {
  const [photoUri, setPhotoUri] = useState<string | undefined>(undefined);
  const [isEditing, setIsEditing] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeSticker, setActiveSticker] = useState<ImageSource | undefined>(undefined);
  const [permission, askPermission] = MediaLibrary.usePermissions({ writeOnly: true });
  const captureZoneRef = useRef<ComponentRef<typeof View>>(null);

  useEffect(() => {
    if (Platform.OS !== 'web' && !permission?.granted) {
      askPermission();
    }
  }, [permission?.granted, askPermission]);

  const handleChoosePhoto = async () => {
    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!pickerResult.canceled) {
      setPhotoUri(pickerResult.assets[0].uri);
      setIsEditing(true);
    }
  };

  const handleResetCanvas = () => {
    setIsEditing(false);
    setActiveSticker(undefined);
  };

  const handleSaveCanvas = async () => {
    if (Platform.OS === 'web') {
      try {
        const dataUri = await captureRef(captureZoneRef, {
          format: 'png',
          quality: 1,
          result: 'data-uri',
        });
        const anchor = document.createElement('a');
        anchor.download = 'stickersmash-export.png';
        anchor.href = dataUri;
        anchor.click();
      } catch (err) {
        console.warn('Не удалось сохранить изображение в веб:', err);
      }
      return;
    }

    try {
      const localPath = await captureRef(captureZoneRef, {
        height: 440,
        quality: 1,
      });
      await MediaLibrary.Asset.create(localPath);
      Alert.alert('Готово', 'Изображение сохранено в галерею.');
    } catch (err) {
      console.warn('Ошибка сохранения в галерею:', err);
      Alert.alert('Ошибка', 'Не удалось сохранить снимок.');
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.canvasZone}>
        <View ref={captureZoneRef} collapsable={false}>
          <ImageViewer imgSource={defaultCanvas} selectedImage={photoUri} />
          {activeSticker ? <StickerOverlay baseSize={48} source={activeSticker} /> : null}
        </View>
      </View>

      {isEditing ? (
        <View style={styles.toolbarZone}>
          <View style={styles.toolbarRow}>
            <ActionIconButton iconName="refresh" caption="Сброс" onPress={handleResetCanvas} />
            <AddStickerButton onPress={() => setSheetOpen(true)} />
            <ActionIconButton iconName="save-alt" caption="Сохранить" onPress={handleSaveCanvas} />
          </View>
        </View>
      ) : (
        <View style={styles.toolbarZone}>
          <Button theme="primary" label="Выбрать фото" onPress={handleChoosePhoto} />
          <Button label="Использовать текущее" onPress={() => setIsEditing(true)} />
        </View>
      )}

      <StickerSheet visible={sheetOpen} onDismiss={() => setSheetOpen(false)}>
        <StickerGallery
          onPickSticker={setActiveSticker}
          onCloseSheet={() => setSheetOpen(false)}
        />
      </StickerSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  canvasZone: {
    flex: 1,
    paddingTop: 28,
  },
  toolbarZone: {
    flex: 1 / 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolbarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
