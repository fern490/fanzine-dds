import { ViroAnimations, ViroMaterials } from '@reactvision/react-viro';
import { JUGADAS } from './jugadas';
import { medidas } from './targets';

/**
 * Materiales (colores) y animaciones de las pizarras de RA.
 * Se registran una sola vez, al importar este archivo.
 *
 * Coordenadas sobre cada marcador (en metros):
 *   X = ancho de la imagen (izquierda -, derecha +)
 *   Y = hacia arriba, saliendo del papel
 *   Z = alto de la imagen (arriba de la hoja -, abajo +)
 */

ViroMaterials.createMaterials({
  granate: { diffuseColor: '#a50044', lightingModel: 'Constant' },
  rojo: { diffuseColor: '#e5484d', lightingModel: 'Constant' },
  azul: { diffuseColor: '#1f4fd1', lightingModel: 'Constant' },
  gris: { diffuseColor: '#c9ced6', lightingModel: 'Constant' },
  amarillo: { diffuseColor: '#ffd23f', lightingModel: 'Constant' },
  blanco: { diffuseColor: '#ffffff', lightingModel: 'Constant' },
  cesped: { diffuseColor: 'rgba(20, 110, 60, 0.9)', lightingModel: 'Constant' },
  boton: { diffuseColor: 'rgba(10, 14, 20, 0.85)', lightingModel: 'Constant' },
});

// Pasa coordenadas de pizarra (-1..1) a metros sobre la imagen
export function aMetros(id, [x, z]) {
  const { ancho, alto } = medidas(id);
  return [x * (ancho / 2) * 0.9, z * (alto / 2) * 0.9];
}

// Nombre de la animación (cadena de pasos) de una ficha
export const nombreAnimacion = (id, grupo, pieza) => `${id}_${grupo}_${pieza}`;

// Convierte la lista de pasos de una ficha en animaciones de Viro.
// Cada paso espera (delay) desde que terminó el anterior hasta su "t".
function registrarPasos(id, grupo, pieza, pasos) {
  if (!pasos || pasos.length === 0) return;
  const animaciones = {};
  const cadena = [];
  let fin = 0;
  pasos.forEach((paso, i) => {
    const [x, z] = aMetros(id, paso.a);
    const nombre = `${nombreAnimacion(id, grupo, pieza)}_${i}`;
    animaciones[nombre] = {
      properties: { positionX: x, positionZ: z },
      duration: paso.d,
      delay: Math.max(0, paso.t - fin),
      easing: 'EaseInEaseOut',
    };
    cadena.push(nombre);
    fin = Math.max(fin, paso.t) + paso.d;
  });
  // un array dentro de otro = los pasos se ejecutan uno después del otro
  animaciones[nombreAnimacion(id, grupo, pieza)] = [cadena];
  ViroAnimations.registerAnimations(animaciones);
}

for (const [id, jugada] of Object.entries(JUGADAS)) {
  for (const grupo of ['fichas', 'rivales']) {
    for (const [pieza, def] of Object.entries(jugada[grupo])) {
      registrarPasos(id, grupo, pieza, def.pasos);
    }
  }
  registrarPasos(id, 'pelota', 'pelota', jugada.pelota.pasos);
}
