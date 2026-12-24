import { Image, type ImageSource } from 'expo-image';
import { StyleSheet } from 'react-native';
import {
  GestureDetector,
  usePanGesture,
  useSimultaneousGestures,
  useTapGesture,
} from 'react-native-gesture-handler';
import Animated, {
  clamp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const CANVAS_W = 320;
const CANVAS_H = 440;

interface StickerOverlayProps {
  baseSize: number;
  source: ImageSource;
}

export function StickerOverlay({ baseSize, source }: StickerOverlayProps) {
  const currentSize = useSharedValue(baseSize);
  const offsetX = useSharedValue(24);
  const offsetY = useSharedValue(24);

  const toggleScaleGesture = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      const nextSize = currentSize.get() === baseSize ? baseSize * 2 : baseSize;
      currentSize.set(nextSize);
      offsetX.set(clamp(offsetX.get(), 0, CANVAS_W - nextSize));
      offsetY.set(clamp(offsetY.get(), 0, CANVAS_H - nextSize));
    },
  });

  const moveGesture = usePanGesture({
    onUpdate: (evt) => {
      offsetX.set(clamp(offsetX.get() + evt.changeX, 0, CANVAS_W - currentSize.get()));
      offsetY.set(clamp(offsetY.get() + evt.changeY, 0, CANVAS_H - currentSize.get()));
    },
  });

  const combinedGesture = useSimultaneousGestures(moveGesture, toggleScaleGesture);

  const animatedBoxStyle = useAnimatedStyle(() => ({
    width: withSpring(currentSize.get()),
    height: withSpring(currentSize.get()),
    transform: [{ translateX: offsetX.get() }, { translateY: offsetY.get() }],
  }));

  return (
    <GestureDetector gesture={combinedGesture}>
      <Animated.View style={[styles.anchor, animatedBoxStyle]}>
        <Image source={source} style={styles.graphic} contentFit="contain" />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  graphic: {
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
});
