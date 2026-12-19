import { useState } from 'react';
import { Image } from 'expo-image';
import * as Picker from 'expo-image-picker';
import { Button, StyleSheet, View } from 'react-native';
import Actions from '../../components/Actions';

const sample = require('../../assets/images/background-image.png');

export default function Home() {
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
    setPhoto(undefined);
  }

  return (
    <View style={styles.page}>
      <View style={styles.photo}>
        <Image source={photo ?? sample} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>
      {editing ? (
        <View style={styles.row}>
          <Button title="Заново" onPress={reset} />
        </View>
      ) : <Actions choose={choose} accept={() => setEditing(true)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, alignItems: 'center' },
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#11273a', padding: 16, gap: 16 },
  photo: { width: '100%', maxWidth: 330, height: '65%', maxHeight: 470, overflow: 'hidden', borderRadius: 6, borderWidth: 6, borderColor: "white" }
});
