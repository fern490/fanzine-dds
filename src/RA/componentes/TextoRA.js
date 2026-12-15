import React from 'react';
import { ViroText } from '@reactvision/react-viro';

// Tamaño del texto 3D. Si en el celular las letras se ven muy grandes o muy
// chicas, ajustá sólo este número (más chico = letras más chicas).
export const ESCALA_TEXTO = 0.05;

/**
 * Texto 3D medido en metros reales: ancho y alto son el tamaño de la caja
 * sobre la hoja (por ejemplo 0.06 = 6 cm).
 */
export default function TextoRA({ texto, ancho, alto, tamanio = 24, color = '#ffffff', escala = 1, ...resto }) {
  const s = ESCALA_TEXTO * escala;
  return (
    <ViroText
      text={texto}
      width={ancho / s}
      height={alto / s}
      scale={[s, s, s]}
      textAlign="center"
      textAlignVertical="center"
      textClipMode="None"
      style={{ fontFamily: 'Arial', fontSize: tamanio, color, fontWeight: 'bold' }}
      {...resto}
    />
  );
}
