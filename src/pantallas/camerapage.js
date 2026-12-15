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
import { ViroARSceneNavigator } from '@reactvision/react-viro';
import EscenaFanzine from '../RA/EscenaFanzine';
import { MARCADORES } from '../RA/targets';
import { colores } from '../tema';

/**
 * Pide permiso de cámara.
 * - Android: hay que pedirlo en tiempo de ejecución.
 * - iOS: ARKit muestra el cartel solo, con el texto de app.json
 *   (cameraUsagePermission), la primera vez que se abre la cámara.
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
  const [estado, setEstado] = useState('Preparando la cámara…');
  const [pagina, setPagina] = useState(null);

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

  const info = pagina ? MARCADORES[pagina] : null;

  return (
    <View style={styles.contenedor}>
      <ViroARSceneNavigator
        style={styles.contenedor}
        autofocus
        numberOfTrackedImages={2}
        initialScene={{ scene: EscenaFanzine }}
        viroAppProps={{ onEstado: setEstado, onPagina: setPagina }}
      />

      {/* Interfaz por encima de la cámara */}
      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        <View style={styles.barra}>
          <TouchableOpacity style={styles.volver} onPress={() => navigation.goBack()}>
            <Text style={styles.volverTexto}>‹ Volver</Text>
          </TouchableOpacity>
          <View style={styles.chip}>
            <View style={[styles.punto, { backgroundColor: info ? colores.verde : colores.textoSuave }]} />
            <Text style={styles.chipTexto}>{info ? `Pág. ${info.pagina} · ${info.nombre}` : 'Buscando página…'}</Text>
          </View>
        </View>

        <View style={styles.ayuda} pointerEvents="none">
          <Text style={styles.ayudaTexto}>{estado}</Text>
          <Text style={styles.ayudaSub}>Acercá el celular a unos 15–20 cm de la página. Tocá una ficha para resaltarla o REPETIR para volver a verla.</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#000' },
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'space-between' },
  barra: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  volver: { backgroundColor: 'rgba(10,14,20,0.75)', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20 },
  volverTexto: { color: colores.texto, fontWeight: 'bold' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10,14,20,0.75)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  punto: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  chipTexto: { color: colores.texto, fontSize: 13, fontWeight: '600' },
  ayuda: {
    margin: 16,
    padding: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(10,14,20,0.8)',
    borderWidth: 1,
    borderColor: colores.borde,
  },
  ayudaTexto: { color: colores.verde, fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  ayudaSub: { color: colores.textoClaro, fontSize: 12, lineHeight: 17 },
  centro: { flex: 1, backgroundColor: colores.fondo, alignItems: 'center', justifyContent: 'center', padding: 24 },
  tituloCentro: { color: colores.texto, fontSize: 22, fontWeight: '900', marginBottom: 8, textAlign: 'center' },
  textoCentro: { color: colores.textoClaro, fontSize: 15, textAlign: 'center', marginTop: 12, lineHeight: 21 },
  boton: { backgroundColor: colores.verde, paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10, marginTop: 24 },
  botonTexto: { color: colores.fondo, fontWeight: 'bold', letterSpacing: 1 },
  link: { color: colores.textoSuave, marginTop: 18, textDecorationLine: 'underline' },
});
