import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import IpViewer from '@/components/IpViewer';
import { colors } from '@/constants/colors';

export default function Index() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.app}>
        <Text style={styles.title}>Мой IP</Text>
        <IpViewer />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  app: {
    flex: 1,
    gap: 16,
    padding: 16,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
});