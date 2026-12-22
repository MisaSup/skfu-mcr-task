import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { Image } from "expo-image";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
export default function Sticker({ source }: { source: number }) {
  const left = useSharedValue(0),
    top = useSharedValue(0),
    size = useSharedValue(1);
  const pan = Gesture.Pan().onChange(({ changeX, changeY }) => {
    left.value = Math.max(-90, Math.min(90, left.value + changeX));
    top.value = Math.max(-90, Math.min(90, top.value + changeY));
  });
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      size.value = withTiming(size.value > 1 ? 1 : 1.55, { duration: 180 });
    });
  const animated = useAnimatedStyle(() => ({
    transform: [
      { translateX: left.value },
      { translateY: top.value },
      { scale: size.value },
    ],
  }));
  return (
    <GestureDetector gesture={Gesture.Exclusive(pan, doubleTap)}>
      <Animated.View
        style={[
          {
            position: "absolute",
            top: "50%",
            left: "50%",
            marginLeft: -42,
            marginTop: -42,
          },
          animated,
        ]}
      >
        <Image source={source} style={{ width: 84, height: 84 }} />
      </Animated.View>
    </GestureDetector>
  );
}
