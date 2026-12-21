import { Button as NativeButton, Host } from '@expo/ui/swift-ui';
import { buttonStyle, controlSize, foregroundStyle, tint } from '@expo/ui/swift-ui/modifiers';
import type { ButtonProps } from './button-props';

export default function Button({ label, onPress, theme }: ButtonProps) {
  const primary = theme === 'primary';
  return (
    <Host matchContents>
      <NativeButton
        label={label}
        onPress={onPress}
        systemImage={primary ? 'photo' : undefined}
        modifiers={[
          controlSize('large'),
          buttonStyle(primary ? 'borderedProminent' : 'borderless'),
          tint(primary ? '#ffd33d' : '#fff'),
          foregroundStyle(primary ? '#25292e' : '#fff'),
        ]}
      />
    </Host>
  );
}
