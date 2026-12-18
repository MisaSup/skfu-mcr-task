import { View, StyleSheet } from 'react-native';
import ImageViewer from '../components/image-viewer';
import Button from '../components/button';

const PlaceholderImage = require('../../assets/images/background-image.png');

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage} />
      </View>
      <View style={styles.buttonsContainer}>
        <Button label="Choose a photo" theme="primary" onPress={() => alert('Choose a photo')} />
        <Button label="Use this photo" onPress={() => alert('Use this photo')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: 20,
  },
  buttonsContainer: {
    paddingBottom: 40,
  },
});
