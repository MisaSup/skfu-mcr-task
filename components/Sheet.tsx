import { Modal, View, Pressable, Text } from "react-native";
import { Image } from "expo-image";
const icons = [1, 2, 3, 4, 5, 6];
const sources = [
  require("../assets/images/emoji1.png"),
  require("../assets/images/emoji2.png"),
  require("../assets/images/emoji3.png"),
  require("../assets/images/emoji4.png"),
  require("../assets/images/emoji5.png"),
  require("../assets/images/emoji6.png"),
];
export default function Sheet({
  visible,
  close,
  select,
}: {
  visible: boolean;
  close: () => void;
  select: (source: number) => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={close}
    >
      <Pressable
        style={{ flex: 1, backgroundColor: "#0007" }}
        onPress={close}
      />
      <View
        style={{
          backgroundColor: "#38414d",
          padding: 22,
          paddingBottom: 48,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        }}
      >
        <Pressable onPress={close}>
          <Text style={{ color: "white", textAlign: "right", fontSize: 18 }}>
            Закрыть ×
          </Text>
        </Pressable>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {sources.map((src, i) => (
            <Pressable
              key={i}
              accessibilityLabel={"Стикер " + icons[i]}
              onPress={() => {
                select(src);
                close();
              }}
            >
              <Image
                source={src}
                style={{ width: 68, height: 68, margin: 6 }}
              />
            </Pressable>
          ))}
        </View>
      </View>
    </Modal>
  );
}
