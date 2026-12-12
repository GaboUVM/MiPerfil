import { useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Saludo() {
  const { nombre, edad } = useLocalSearchParams<{
    nombre: string;
    edad?: string;
  }>();

  return (
    <View style={styles.contenedor}>
      <Image source={require("../../assets/perfil.jpg")} style={styles.foto} />
      <Text style={styles.texto}>¡Hola, {nombre || "invitado"}!</Text>
      {edad ? <Text style={styles.subtexto}>Tienes {edad} años</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#F4F6F9",
  },
  foto: { width: 140, height: 140, borderRadius: 70 },
  texto: { fontSize: 24, fontWeight: "bold", color: "#1916df" },
  subtexto: { fontSize: 18, color: "#475569" },
});
