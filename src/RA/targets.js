import { ViroARTrackingTargets } from '@viro-community/react-viro';

ViroARTrackingTargets.createTargets({
  targetPrueba: {
    source: require('../../assets/targets/test.jpg'),
    orientation: 'Up',
    physicalWidth: 0.05,
  },
});