import { StyleSheet, Text } from 'react-native';

type Props = {
  ip: string | null;
};

export default function IpViewer({ ip }: Props) {
  return (
    <Text style={styles.text}>
      {ip ? `Ваш IP: ${ip}` : 'Нажмите кнопку, чтобы узнать IP'}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
});