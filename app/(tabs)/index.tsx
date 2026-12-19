import { save } from "../../lib/save";
import Sticker from "../../components/Sticker";
import EmojiPicker from "../../components/EmojiPicker";
import { useState, useRef } from 'react';
import { Image } from 'expo-image';
import * as Picker from 'expo-image-picker';
import { Button, Text, StyleSheet, View } from 'react-native';
import Actions from '../../components/Actions';

const sample = require('../../assets/images/background-image.png');

export default function Home() {
  const preview = useRef<View>(null);

  async function download() {
    if (!preview.current) return;
    try {
      await save(preview.current);
    } catch {
      alert("Не удалось сохранить фото");
    }
  }
  const [open, setOpen] = useState(false);
  const [icon, setIcon] = useState<number>();
  const [photo, setPhoto] = useState<string>();
  const [editing, setEditing] = useState(false);

  async function choose() {
    try {
      const result = await Picker.launchImageLibraryAsync({ quality: 1 });
      if (!result.canceled) {
        setPhoto(result.assets[0].uri);
        setEditing(true);
      }
    } catch {
      alert('Не удалось открыть галерею');
    }
  }

  function reset() {
    setEditing(false);
    setIcon(undefined);
    setPhoto(undefined);
  }

  return (
    <View style={styles.page}>
      <View ref={preview} collapsable={false} style={styles.photo}>
        <Image source={photo ?? sample} style={StyleSheet.absoluteFill} contentFit="cover" />
        {icon != null && <Sticker icon={icon} />}
      </View>
      {open && <EmojiPicker close={() => setOpen(false)} select={value => { setIcon(value); setOpen(false); }} />}
      {icon != null && <Text style={{color:"white"}}>Два касания меняют размер</Text>}
      {editing ? (
        <View style={styles.row}>
          <Button title="Заново" onPress={reset} />
          <Button title="Наклейки" onPress={() => setOpen(true)} />
          <Button title="Сохранить" onPress={download} />
        </View>
      ) : <Actions choose={choose} accept={() => setEditing(true)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, alignItems: 'center' },
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#11273a', padding: 16, gap: 16 },
  photo: { alignItems: "center", justifyContent: "center", width: '100%', maxWidth: 330, height: '65%', maxHeight: 470, overflow: 'hidden', borderRadius: 6, borderWidth: 6, borderColor: "white" }
});
