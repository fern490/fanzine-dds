import { ViroARTrackingTargets } from '@viro-community/react-viro';

ViroARTrackingTargets.createTargets({
  targetPrueba: {
    source: require('../../assets/targets/test.jpg'),
    orientation: 'Up',
    physicalWidth: 0.5, // Ancho aproximado del logo real en metros (ej. 8 cm)
  },
});