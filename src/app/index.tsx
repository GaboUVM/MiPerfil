import { Link, router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Inicio() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [error, setError] = useState("");

  const saludar = () => {
    if (nombre.trim() === "") {
      setError("Por favor escribe tu nombre antes de continuar");
      return;
    }
    setError("");
    router.push({ pathname: "/saludo", params: { nombre, edad } });
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Manejo de Pantallas</Text>

      <TextInput
        style={styles.input}
        placeholder="Escribe tu nombre"
        placeholderTextColor="#64748B"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Escribe tu edad (opcional)"
        placeholderTextColor="#64748B"
        value={edad}
        onChangeText={setEdad}
        keyboardType="numeric"
      />

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.boton} onPress={saludar}>
        <Text style={styles.textoBoton}>Saludar</Text>
      </Pressable>

      <Link href="/acerca" style={styles.link}>
        Acerca de esta app
      </Link>

      <Link href="/contacto" style={styles.link}>
        Contacto
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    gap: 12,
    backgroundColor: "#F4F6F9",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1916df",
  },
  input: {
    borderWidth: 1,
    borderColor: "#1916df",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    color: "#0F172A",
    fontSize: 16,
  },
  error: { color: "#DC2626", textAlign: "center", fontWeight: "bold" },
  boton: {
    backgroundColor: "#1916df",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  textoBoton: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: {
    textAlign: "center",
    color: "#1916df",
    fontWeight: "600",
    marginTop: 4,
  },
});
