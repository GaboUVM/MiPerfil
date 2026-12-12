import { StyleSheet, Text, View } from "react-native";

export default function Contacto() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Contacto</Text>
      <Text style={styles.texto}>Correo: A830185752@my.uvm.edu.mx</Text>
      <Text style={styles.texto}>Campus: Puebla</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 12,
    backgroundColor: "#F4F6F9",
  },
  titulo: { fontSize: 26, fontWeight: "bold", color: "#1916df" },
  texto: { fontSize: 16, color: "#333" },
});
