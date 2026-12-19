import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.page}>
      <Text style={styles.tag}>EXPO / 00</Text>
      <Text style={styles.title}>Привет, Ставрополь!</Text>
      <Text style={styles.caption}>Вольский Руслан Денисович · ПМИ-Б-О-25-1</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', backgroundColor: '#11273a', padding: 28, gap: 18 },
  tag: { color: '#91ebca', letterSpacing: 4 },
  title: { color: 'white', fontSize: 38, fontWeight: '700' },
  caption: { color: '#c4d6e0', fontSize: 16 }
});
