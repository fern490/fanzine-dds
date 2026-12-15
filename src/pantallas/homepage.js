import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

/**
 * Pantalla de bienvenida con la identidad visual del fanzine impreso:
 * papel blanco, tinta negra, títulos recortados e inclinados y la misma
 * ilustración de tapa ("3 maneras de ganar un partido").
 */
const TITULO = require('../../assets/inicio/tapa_futbol.png'); // 713 × 243
const TAPA = require('../../assets/inicio/tapa.png'); // 1098 × 780
const STICKER = require('../../assets/inicio/tacticas.png'); // 677 × 131

const PASOS = [
  'Abrí el fanzine en las páginas con el sello ◉ RA (2, 4 y 6).',
  'Tocá "Iniciar experiencia" y dale permiso a la cámara.',
  'Apuntá a la pizarra a 15–20 cm y mirá la jugada en 3D.',
];

export default function HomePage({ navigation }) {
  return (
    <SafeAreaView style={styles.papel}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.numero}>N.º 1 · 2026 · FANZINE</Text>
        <Image source={TITULO} style={styles.titulo} resizeMode="contain" accessibilityLabel="Fútbol" />
        <Text style={styles.subtitulo}>El arte de pensar antes de correr</Text>

        <Image
          source={TAPA}
          style={styles.tapa}
          resizeMode="contain"
          accessibilityLabel="Tres maneras de ganar un partido: tenerla, recuperarla y cerrarla"
        />
        <Image source={STICKER} style={styles.sticker} resizeMode="contain" accessibilityLabel="Tácticas que hicieron historia" />

        <View style={styles.pasos}>
          {PASOS.map((paso, i) => (
            <View key={paso} style={styles.paso}>
              <Text style={styles.pasoNumero}>{i + 1}</Text>
              <Text style={styles.pasoTexto}>{paso}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.boton}
          onPress={() => navigation.navigate('Camara')}
          activeOpacity={0.8}
          accessibilityRole="button"
        >
          <Text style={styles.botonTexto}>INICIAR EXPERIENCIA</Text>
        </TouchableOpacity>

        <Text style={styles.pie}>
          Proyecto Interáreas · Comunicación · Diseño Multimedial · Desarrollo de Sistemas
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const TINTA = '#0a0e14';
const VERDE = '#00cc66';

const styles = StyleSheet.create({
  papel: { flex: 1, backgroundColor: '#ffffff' },
  contenido: { flexGrow: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 },
  numero: { color: TINTA, fontSize: 11, fontWeight: 'bold', letterSpacing: 2 },
  titulo: { width: '88%', aspectRatio: 713 / 243, marginTop: 6 },
  subtitulo: { color: TINTA, fontSize: 16, fontStyle: 'italic', marginTop: 2 },
  tapa: { width: '100%', aspectRatio: 1098 / 780, marginTop: 14 },
  sticker: { width: '82%', aspectRatio: 677 / 131, marginTop: 6 },
  pasos: { alignSelf: 'stretch', marginTop: 14 },
  paso: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  pasoNumero: {
    color: '#ffffff',
    backgroundColor: TINTA,
    fontWeight: '900',
    width: 22,
    height: 22,
    lineHeight: 22,
    textAlign: 'center',
    borderRadius: 11,
    marginRight: 10,
    overflow: 'hidden',
  },
  pasoTexto: { flex: 1, color: TINTA, fontSize: 14, lineHeight: 20 },
  boton: {
    alignSelf: 'stretch',
    backgroundColor: VERDE,
    borderWidth: 3,
    borderColor: TINTA,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 'auto',
    transform: [{ rotate: '-1.5deg' }],
  },
  botonTexto: { color: TINTA, fontSize: 17, fontWeight: '900', letterSpacing: 1.5 },
  pie: { color: '#6b7684', fontSize: 11, textAlign: 'center', marginTop: 14 },
});
