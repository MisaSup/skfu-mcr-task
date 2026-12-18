import { StyleSheet, Text, View } from 'react-native';

import { Spinner } from './Spinner';

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

type Props = {
  status: RequestStatus;
  ip: string;
  errorMessage: string;
};

export function IpViewer({ status, ip, errorMessage }: Props) {
  return (
    <View style={styles.resultBox}>
      {status === 'idle' && (
        <Text style={styles.hint}>Нажмите кнопку, чтобы узнать свой IP-адрес</Text>
      )}
      {status === 'loading' && <Spinner />}
      {status === 'success' && (
        <Text style={styles.ipText} selectable>
          {ip}
        </Text>
      )}
      {status === 'error' && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  resultBox: {
    width: '100%',
    maxWidth: 360,
    minHeight: 112,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
  },
  ipText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 15,
    color: '#dc2626',
    textAlign: 'center',
    lineHeight: 22,
  },
});