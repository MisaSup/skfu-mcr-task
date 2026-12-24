import type { ImageSource } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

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

  return (
    <View style={styles.screen}>
      <View style={styles.canvasZone}>
        <View>
          <ImageViewer imgSource={defaultCanvas} selectedImage={photoUri} />
          {activeSticker ? <StickerOverlay baseSize={48} source={activeSticker} /> : null}
        </View>
      </View>

      {isEditing ? (
        <View style={styles.toolbarZone}>
          <View style={styles.toolbarRow}>
            <ActionIconButton iconName="refresh" caption="Сброс" onPress={handleResetCanvas} />
            <AddStickerButton onPress={() => setSheetOpen(true)} />
            <ActionIconButton iconName="save-alt" caption="Сохранить" onPress={() => {}} />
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
