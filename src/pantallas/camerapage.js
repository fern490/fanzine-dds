import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';
import { URL_RA } from '../config';
import { colores } from '../tema';

/**
 * Pantalla de Realidad Aumentada.
 *
 * La RA corre en una página web (docs/ar/index.html, con MindAR) que se abre
 * dentro de la app con un WebView. Así funciona en celulares sin ARCore.
 *
 * Permisos de cámara:
 * - Android: la app pide el permiso y el WebView se lo pasa a la página.
 * - iOS: el sistema pregunta solo, con el texto de app.json.
 */
async function pedirPermisoCamara() {
  if (Platform.OS !== 'android') return 'concedido';
  const resultado = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
    title: 'Permiso de cámara',
    message: 'Necesitamos la cámara para reconocer las páginas del fanzine y mostrar la Realidad Aumentada.',
    buttonPositive: 'Permitir',
    buttonNegative: 'Ahora no',
  });
  if (resultado === PermissionsAndroid.RESULTS.GRANTED) return 'concedido';
  if (resultado === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) return 'bloqueado';
  return 'denegado';
}

export default function CameraPage({ navigation }) {
  const [permiso, setPermiso] = useState('pidiendo'); // pidiendo | concedido | denegado | bloqueado
  const [errorRed, setErrorRed] = useState(false);

  const solicitar = useCallback(async () => {
    setPermiso('pidiendo');
    setPermiso(await pedirPermisoCamara());
  }, []);

  useEffect(() => {
    solicitar();
  }, [solicitar]);

  if (permiso === 'pidiendo') {
    return (
      <View style={styles.centro}>
        <ActivityIndicator color={colores.verde} size="large" />
        <Text style={styles.textoCentro}>Pidiendo permiso de cámara…</Text>
      </View>
    );
  }

  if (permiso !== 'concedido') {
    return (
      <SafeAreaView style={styles.centro}>
        <Text style={styles.tituloCentro}>Sin cámara no hay magia</Text>
        <Text style={styles.textoCentro}>
          Para ver las páginas en Realidad Aumentada la app necesita usar la cámara.
        </Text>
        {permiso === 'bloqueado' ? (
          <TouchableOpacity style={styles.boton} onPress={() => Linking.openSettings()}>
            <Text style={styles.botonTexto}>ABRIR AJUSTES</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.boton} onPress={solicitar}>
            <Text style={styles.botonTexto}>DAR PERMISO</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Volver al inicio</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (errorRed) {
    return (
      <SafeAreaView style={styles.centro}>
        <Text style={styles.tituloCentro}>No se pudo cargar la RA</Text>
        <Text style={styles.textoCentro}>La Realidad Aumentada necesita conexión a internet. Revisá el Wi-Fi o los datos.</Text>
        <TouchableOpacity style={styles.boton} onPress={() => setErrorRed(false)}>
          <Text style={styles.botonTexto}>REINTENTAR</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Volver al inicio</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />
      <WebView
        source={{ uri: URL_RA }}
        style={styles.contenedor}
        javaScriptEnabled
        domStorageEnabled
        // cámara dentro del WebView
        mediaCapturePermissionGrantType="grant"
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        startInLoadingState
        renderLoading={() => (
          <View style={[styles.centro, StyleSheet.absoluteFill]}>
            <ActivityIndicator color={colores.verde} size="large" />
            <Text style={styles.textoCentro}>Cargando la Realidad Aumentada…</Text>
          </View>
        )}
        onError={() => setErrorRed(true)}
        onHttpError={() => setErrorRed(true)}
      />

      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        <TouchableOpacity style={styles.volver} onPress={() => navigation.goBack()}>
          <Text style={styles.volverTexto}>‹ Volver</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#000' },
  overlay: { position: 'absolute', top: 0, left: 0, paddingHorizontal: 14, paddingTop: 8 },
  volver: { backgroundColor: 'rgba(10,14,20,0.8)', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20 },
  volverTexto: { color: colores.texto, fontWeight: 'bold' },
  centro: { flex: 1, backgroundColor: colores.fondo, alignItems: 'center', justifyContent: 'center', padding: 24 },
  tituloCentro: { color: colores.texto, fontSize: 22, fontWeight: '900', marginBottom: 8, textAlign: 'center' },
  textoCentro: { color: colores.textoClaro, fontSize: 15, textAlign: 'center', marginTop: 12, lineHeight: 21 },
  boton: { backgroundColor: colores.verde, paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10, marginTop: 24 },
  botonTexto: { color: colores.fondo, fontWeight: 'bold', letterSpacing: 1 },
  link: { color: colores.textoSuave, marginTop: 18, textDecorationLine: 'underline' },
});
