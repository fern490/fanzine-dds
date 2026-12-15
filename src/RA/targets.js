import { ViroARTrackingTargets } from '@reactvision/react-viro';

/**
 * REGISTRO DE IMÁGENES (MARCADORES)
 * ---------------------------------------------------------------------------
 * La app sólo reconoce las imágenes que están registradas acá ANTES de abrir
 * la cámara. Para cada página del fanzine con Realidad Aumentada:
 *
 *  1. Guardá la MISMA imagen que vas a imprimir en assets/targets/
 *     (mismo nombre de archivo que figura abajo, o cambiá el require).
 *  2. Imprimí el fanzine y medí con una regla el ANCHO de la imagen ya
 *     impresa. Ponelo en anchoCm (y el alto en altoCm).
 *
 * El fanzine es un mini-zine (A4 doblada en 8), así que las imágenes miden
 * 5,6 × 4,2 cm. Si imprimís la hoja achicada, medí y corregí estos números.
 *
 * Consejos para que el celular la reconozca:
 *  - Mucho detalle y contraste (dibujos, texto, texturas).
 *    Evitá fondos lisos, degradés y patrones que se repiten.
 *  - Que no sea simétrica. Una cancha dibujada sola NO sirve: es simétrica
 *    y casi lisa. Sumale escudo, nombres, flechas, garabatos, texto.
 *  - Mínimo 480 px de ancho (ideal 1000 px o más). Papel mate.
 */
export const MARCADORES = {
  barcelona: {
    nombre: 'Barça de Guardiola',
    pagina: 2,
    imagen: require('../../assets/targets/pagina_barcelona.jpg'),
    anchoCm: 5.6,
    altoCm: 4.2,
  },
  liverpool: {
    nombre: 'Liverpool de Klopp',
    pagina: 4,
    imagen: require('../../assets/targets/pagina_liverpool.jpg'),
    anchoCm: 5.6,
    altoCm: 4.2,
  },
  inter: {
    nombre: 'Inter de Herrera',
    pagina: 6,
    imagen: require('../../assets/targets/pagina_inter.jpg'),
    anchoCm: 5.6,
    altoCm: 4.2,
  },
};

// Viro trabaja en metros: 5,6 cm = 0.056 m
export const medidas = (id) => ({
  ancho: MARCADORES[id].anchoCm / 100,
  alto: MARCADORES[id].altoCm / 100,
});

const targets = {};
for (const [id, m] of Object.entries(MARCADORES)) {
  targets[id] = {
    source: m.imagen,
    orientation: 'Up',
    physicalWidth: m.anchoCm / 100,
  };
}

ViroARTrackingTargets.createTargets(targets);
