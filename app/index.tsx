import { View, Text } from "react-native";
export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#172235",
      }}
    >
      <Text style={{ color: "#ccff67", fontSize: 28, fontWeight: "bold" }}>
        {" "}
        Привет, СКФУ!{" "}
      </Text>
      <Text style={{ color: "white", marginTop: 16 }}>
        Владислав Кузьминов · ПМИ-б-о-25-1
      </Text>
    </View>
  );
}
