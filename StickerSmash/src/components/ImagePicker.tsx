import { Image } from 'expo-image';
import { StyleSheet, Pressable, Text, View } from 'react-native';

const PlaceholderImage = require('@/assets/images/background-image.png');

export default function ImagePicker() {
  return (
    <View style={styles.container}>
      <Image
        source={PlaceholderImage}
        style={styles.image}
      />
      <Pressable style={styles.button} onPress={() => {}}>
        <Text style={styles.buttonLabel}>Choose a photo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
  button: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#ffd33d',
    borderRadius: 8,
  },
  buttonLabel: {
    color: '#25292e',
    fontWeight: 'bold',
  },
});