import { Image } from "expo-image";
import { View, StyleSheet, Alert } from "react-native";
import Action from "../../components/Action";
import Choice from "../../components/Choice";
const background = require("../../assets/images/background-image.png");
export default function Editor() {
  return (
    <View style={styles.page}>
      <View style={styles.photo}>
        <Image
          source={background}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
      </View>
      <Choice label="Выбрать фото" onPress={() => Alert.alert("Выбор фото")} />
      <Action
        label="Использовать это фото"
        onPress={() => Alert.alert("Фото выбрано")}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#202530",
    padding: 16,
    gap: 12,
  },
  photo: {
    width: "100%",
    maxWidth: 320,
    height: "65%",
    maxHeight: 440,
    borderRadius: 20,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
});
