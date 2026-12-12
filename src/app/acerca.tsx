import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Acerca() {
  return (
    <View style={{ flex: 1, padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Acerca de esta app
      </Text>
      <Text style={{ fontSize: 16 }}>
        Hecha con React Native y Expo Router.
      </Text>
      <Text style={{ fontSize: 16 }}>Autor: (Gabriel Guerrero Romero)</Text>
      <Pressable
        onPress={() => router.back()}
        style={{
          backgroundColor: "#1916df",
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Regresar al inicio
        </Text>
      </Pressable>
    </View>
  );
}
