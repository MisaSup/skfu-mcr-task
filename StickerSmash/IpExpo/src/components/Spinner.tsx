import { ActivityIndicator } from 'react-native';

import { colors } from '@/constants/colors';

export default function Spinner() {
  return <ActivityIndicator size="large" color={colors.accent} accessibilityLabel="Загрузка" />;
}