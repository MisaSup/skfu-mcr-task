import { Text, View } from "react-native";
export default function Help() {
  return (
    <View style={{ flex: 1, padding: 28, backgroundColor: "#edf6fc" }}>
      <Text style={{ fontWeight: "bold", fontSize: 24 }}>
        Как собрать открытку
      </Text>
      <Text style={{ fontSize: 18, lineHeight: 28, marginTop: 16 }}>
        Начните с фотографии. В редакторе можно оставить пример с корги или
        взять кадр из своей галереи.
      </Text>
      <Text style={{ marginTop: 16 }}>
        Добавляйте стикеры по одному. Перетащите их пальцем, нажмите дважды для
        изменения размера. Последнюю наклейку можно отменить.
      </Text>
    </View>
  );
}
