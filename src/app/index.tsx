import { useState } from 'react';
import { View, StyleSheet, Button as RNButton } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import ImageViewer from '../components/image-viewer';
import Button from '../components/button';

const PlaceholderImage = require('../../assets/images/background-image.png');

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [showAppOptions, setShowAppOptions] = useState(false);

  const pickImageAsync = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setShowAppOptions(true);
    } else {
      alert('You did not select any image.');
    }
  };

  const onReset = () => {
    setShowAppOptions(false);
    setSelectedImage(undefined);
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
      </View>
      <View style={styles.buttonsContainer}>
        <Button
          label={selectedImage ? 'Use this photo' : 'Choose a photo'}
          theme="primary"
          onPress={selectedImage ? () => setShowAppOptions(true) : pickImageAsync}
        />
        <Button label="Reset" onPress={onReset} />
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
