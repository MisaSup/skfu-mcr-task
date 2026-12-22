import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';
import {
  GestureDetector, usePanGesture, useSimultaneousGestures, useTapGesture,
} from 'react-native-gesture-handler';
import Animated, { clamp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type Props = { source: number; width: number; height: number };

export default function EmojiSticker({ source, width, height }: Props) {
  const small = Math.min(40, width, height);
  const large = Math.min(80, width, height);
  const size = useSharedValue(small);
  const expanded = useSharedValue(false);
  const x = useSharedValue(width / 2);
  const y = useSharedValue(height / 2);

  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      const next = expanded.get() ? small : large;
      expanded.set(!expanded.get());
      size.set(withSpring(next, { overshootClamping: true }));
    },
  });

  const drag = usePanGesture({
    onUpdate: event => {
      const radius = size.get() / 2;
      x.set(clamp(x.get() + event.changeX, radius, width - radius));
      y.set(clamp(y.get() + event.changeY, radius, height - radius));
    },
  });

  const gesture = useSimultaneousGestures(drag, doubleTap);
  const position = useAnimatedStyle(() => {
    const side = size.get();
    return {
      width: side,
      height: side,
      left: clamp(x.get() - side / 2, 0, width - side),
      top: clamp(y.get() - side / 2, 0, height - side),
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View testID="sticker" style={[styles.sticker, position]}>
        <Image pointerEvents="none" source={source} style={styles.image} contentFit="contain" />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  sticker: { position: 'absolute' },
  image: { flex: 1 },
});
