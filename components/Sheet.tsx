import {
  Modal,
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Text,
} from "react-native";
import { Image } from "expo-image";
const stickers = [
  require("../assets/images/emoji1.png"),
  require("../assets/images/emoji2.png"),
  require("../assets/images/emoji3.png"),
  require("../assets/images/emoji4.png"),
  require("../assets/images/emoji5.png"),
  require("../assets/images/emoji6.png"),
];
export default function Sheet({
  close,
  select,
}: {
  close: () => void;
  select: (id: number) => void;
}) {
  return (
    <Modal transparent animationType="slide" onRequestClose={close}>
      <Pressable
        style={{ flex: 1, backgroundColor: "#0006" }}
        onPress={close}
        accessibilityLabel="Закрыть"
      />
      <View style={styles.sheet}>
        <Text style={styles.heading}>Выберите наклейку</Text>
        <ScrollView horizontal>
          {stickers.map((id, index) => (
            <Pressable
              key={index}
              accessibilityLabel={"Наклейка " + (index + 1)}
              onPress={() => {
                select(id);
                close();
              }}
            >
              <Image style={styles.item} source={id} />
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  sheet: {
    backgroundColor: "#30394a",
    padding: 20,
    paddingBottom: 40,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  heading: { color: "white", fontSize: 18, fontWeight: "600" },
  item: { width: 70, height: 70, margin: 10 },
});
