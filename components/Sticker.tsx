import { Image } from "expo-image";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
export default function Sticker({ source }: { source: number }) {
  const x = useSharedValue(0),
    y = useSharedValue(0),
    scale = useSharedValue(1);
  const drag = Gesture.Pan().onChange((e) => {
    x.value += e.changeX;
    y.value += e.changeY;
  });
  const zoom = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      scale.value = withTiming(scale.value === 1 ? 2 : 1);
    });
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value },
      { translateY: y.value },
      { scale: scale.value },
    ],
  }));
  return (
    <GestureDetector gesture={Gesture.Race(drag, zoom)}>
      <Animated.View style={style}>
        <Image source={source} style={{ width: 80, height: 80 }} />
      </Animated.View>
    </GestureDetector>
  );
}
