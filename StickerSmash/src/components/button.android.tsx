import { Button as FilledButton, Host, Icon, Row, Text, TextButton } from '@expo/ui/jetpack-compose';
import type { ButtonProps } from './button-props';

const photoIcon = require('@expo/material-symbols/image.xml');

export default function Button({ label, onPress, theme }: ButtonProps) {
  const primary = theme === 'primary';
  return (
    <Host matchContents>
      {primary ? (
        <FilledButton onClick={onPress} colors={{ containerColor: '#ffd33d' }}>
          <Row horizontalArrangement={{ spacedBy: 8 }} verticalAlignment="center">
            <Icon source={photoIcon} tint="#25292e" size={20} />
            <Text color="#25292e">{label}</Text>
          </Row>
        </FilledButton>
      ) : (
        <TextButton onClick={onPress}>
          <Text color="#fff">{label}</Text>
        </TextButton>
      )}
    </Host>
  );
}
