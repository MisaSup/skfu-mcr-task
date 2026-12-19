import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Actions from '../../components/Actions';

const sample = require('../../assets/images/background-image.png');

export default function Home() {
  return (
    <View style={styles.page}>
      <View style={styles.photo}>
        <Image source={sample} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>
      <Actions choose={() => alert('Выбор из галереи')} accept={() => alert('Фото выбрано')} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#11273a', padding: 16, gap: 16 },
  photo: { width: '100%', maxWidth: 330, height: '65%', maxHeight: 470, overflow: 'hidden', borderRadius: 6, borderWidth: 6, borderColor: "white" }
});
