import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function HomePage({ iniciar }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.badge}>-FANZINE-</Text>
          <Text style={styles.titulo}>FÚTBOL</Text>
          <Text style={styles.subtitulo}>
            El arte de pensar antes de correr
          </Text>
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.cardTitulo}>Instrucciones de uso:</Text>
          <Text style={styles.cardPaso}>1. Abrí tu fanzine.</Text>
          <Text style={styles.cardPaso}>
            2. Presioná "Iniciar Experiencia" para activar la cámara.
          </Text>
          <Text style={styles.cardPaso}>
            3. Apuntá a las páginas para ver las jugadas en Realidad Aumentada.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.btnIniciar}
          onPress={iniciar}
          activeOpacity={0.8}
        >
          <Text style={styles.btnTexto}>INICIAR EXPERIENCIA</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0e14" },

  content: { flex: 1, justifyContent: "space-between", padding: 24 },
  header: { alignItems: "center", marginTop: 40 },
  badge: {
    color: "#00cc66",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  titulo: {
    fontSize: 44,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: 4,
  },
  subtitulo: {
    fontSize: 16,
    color: "#9aa5b1",
    fontStyle: "italic",
    marginTop: 4,
  },
  cardInfo: {
    backgroundColor: "#161f2c",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#243247",
  },
  cardTitulo: {
    color: "#00cc66",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  cardPaso: { color: "#d3dde8", fontSize: 14, lineHeight: 22, marginBottom: 8 },
  btnIniciar: {
    backgroundColor: "#00cc66",
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: "center",
  },
  btnTexto: {
    color: "#0a0e14",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
