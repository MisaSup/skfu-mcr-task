import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export default function Sticker({ icon }: { icon: number }) {
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const scale = useSharedValue(1);

  const drag = Gesture.Pan().onChange(event => {
    x.value += event.changeX;
    y.value += event.changeY;
  });
  const zoom = Gesture.Tap().numberOfTaps(2).onEnd(() => {
    scale.value = withTiming(scale.value > 1 ? 1 : 2);
  });
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { translateY: y.value }, { scale: scale.value }]
  }));

  return (
    <GestureDetector gesture={Gesture.Race(drag, zoom)}>
      <Animated.Image source={icon} style={[{ width: 80, height: 80 }, style]} />
    </GestureDetector>
  );
}
