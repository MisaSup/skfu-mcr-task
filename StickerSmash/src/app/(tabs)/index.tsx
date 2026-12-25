import { View, StyleSheet } from 'react-native';
import ImagePicker from '@/components/ImagePicker';

export default function Index() {
  return (
    <View style={styles.container}>
      <ImagePicker />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
});