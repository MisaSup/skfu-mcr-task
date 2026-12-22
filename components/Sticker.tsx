import { Image } from "expo-image";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
export default function Sticker({ source }: { source: number }) {
  const x = useSharedValue(0),
    y = useSharedValue(0),
    scale = useSharedValue(1);
  const drag = Gesture.Pan().onChange((e) => {
    x.value = Math.min(105, Math.max(-105, x.value + e.changeX));
    y.value = Math.min(140, Math.max(-140, y.value + e.changeY));
  });
  const zoom = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      scale.value = withSpring(scale.value > 1 ? 1 : 1.75);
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
      <Animated.View
        style={[{ position: "absolute", top: "35%", left: "35%" }, style]}
      >
        <Image source={source} style={{ width: 90, height: 90 }} />
      </Animated.View>
    </GestureDetector>
  );
}
