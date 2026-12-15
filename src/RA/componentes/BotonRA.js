import React from 'react';
import { ViroNode, ViroQuad } from '@reactvision/react-viro';
import TextoRA from './TextoRA';

/**
 * Botón virtual que aparece "acostado" sobre la hoja y responde al toque.
 * position: [x, y, z] en metros sobre el marcador.
 */
export default function BotonRA({ texto, onPress, position, ancho = 0.05, alto = 0.014, material = 'boton' }) {
  return (
    <ViroNode position={position} rotation={[-90, 0, 0]}>
      <ViroQuad width={ancho} height={alto} materials={[material]} onClick={onPress} />
      <TextoRA texto={texto} ancho={ancho} alto={alto} tamanio={18} position={[0, 0, 0.0005]} onClick={onPress} />
    </ViroNode>
  );
}
