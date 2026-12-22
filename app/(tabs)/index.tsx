import * as Picker from 'expo-image-picker';
import { View, ScrollView, Text, StyleSheet } from "react-native";
import { useState } from "react";
import Action from "../../components/Action";
import Preview from "../../components/Preview";
export default function Editor() {
  const [message, setMessage] = useState("");
const [uri,setUri]=useState<string>()
async function pick(){try{const result=await Picker.launchImageLibraryAsync({mediaTypes:['images'],allowsEditing:true,quality:1});if(!result.canceled){setUri(result.assets[0].uri);setMessage('')}}catch{setMessage('Не удалось открыть фото')}}
return (
    <ScrollView
      style={{ backgroundColor: "#25292e" }}
      contentContainerStyle={styles.page}
    >
      <View style={styles.frame}>
        <Preview uri={uri} />
      </View>
      <Action
        label="Выбрать фото"
        onPress={pick}
      />
      <Action
        label="Использовать фото"
        onPress={() => setMessage("Фото выбрано")}
      />
      <Text style={{ color: "white" }}>{message}</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { alignItems: "center", gap: 16, padding: 16 },
  frame: {
    width: "100%",
    maxWidth: 320,
    aspectRatio: 3 / 4,
    borderRadius: 18,
    overflow: "hidden",
  },
});
