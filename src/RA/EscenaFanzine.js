import React from 'react';
import { ViroAmbientLight, ViroARScene, ViroTrackingStateConstants } from '@reactvision/react-viro';

// Importar estos dos archivos registra las imágenes, colores y animaciones
import './targets';
import './recursos';

import PizarraTactica from './marcadores/PizarraTactica';

/**
 * Escena de RA: una pizarra táctica por cada página aumentada del fanzine.
 * Se comunica con la pantalla de cámara (camerapage.js) a través de
 * viroAppProps: onEstado(texto) y onPagina(id).
 */
export default function EscenaFanzine(props) {
  const app = props.sceneNavigator?.viroAppProps ?? {};

  const onTracking = (estado) => {
    if (estado === ViroTrackingStateConstants.TRACKING_NORMAL) {
      app.onEstado?.('Apuntá a una página con el sello RA');
    } else {
      app.onEstado?.('Preparando la cámara… mové el celular despacio');
    }
  };

  const onEncontrado = (id) => app.onPagina?.(id);

  return (
    <ViroARScene onTrackingUpdated={onTracking}>
      <ViroAmbientLight color="#ffffff" />
      <PizarraTactica id="barcelona" onEncontrado={onEncontrado} />
      <PizarraTactica id="liverpool" onEncontrado={onEncontrado} />
      <PizarraTactica id="inter" onEncontrado={onEncontrado} />
    </ViroARScene>
  );
}
