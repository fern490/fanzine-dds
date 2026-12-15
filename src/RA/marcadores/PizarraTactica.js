import React, { useEffect, useState } from 'react';
import { ViroARImageMarker, ViroBox, ViroNode, ViroQuad, ViroSphere } from '@reactvision/react-viro';
import { medidas } from '../targets';
import { JUGADAS } from '../jugadas';
import { aMetros, nombreAnimacion } from '../recursos';
import BotonRA from '../componentes/BotonRA';
import TextoRA from '../componentes/TextoRA';

/**
 * Una pizarra táctica 3D que aparece sobre la página del fanzine.
 * Sirve para los 3 equipos: la jugada sale de jugadas.js según el "id".
 *
 * Interacción:
 *  - Tocar una ficha la resalta en amarillo (para seguir a un jugador).
 *  - REPETIR vuelve a mostrar la jugada desde el principio.
 */
export default function PizarraTactica({ id, onEncontrado }) {
  const jugada = JUGADAS[id];
  const { ancho, alto } = medidas(id);
  const k = ancho / 0.1; // escala respecto de una imagen de 10 cm

  const [visible, setVisible] = useState(false);
  const [repeticion, setRepeticion] = useState(0);
  const [resaltada, setResaltada] = useState(null);
  const [texto, setTexto] = useState('');

  // Textos que acompañan la jugada (se reprograman en cada repetición)
  useEffect(() => {
    if (!visible) return undefined;
    const timers = jugada.textos.map(({ t, texto: tx }) => setTimeout(() => setTexto(tx), t));
    return () => timers.forEach(clearTimeout);
  }, [visible, repeticion, jugada]);

  const altoFicha = 0.018 * k;
  const ladoFicha = 0.008 * k;
  const yFicha = altoFicha / 2 + 0.002;
  const w = ancho / 2;
  const h = alto / 2;

  const linea = (x, z, lx, lz, key) => (
    <ViroBox key={key} position={[x, 0.0025, z]} scale={[lx, 0.0004, lz]} materials={['blanco']} />
  );

  const ficha = (grupo, pieza, def) => {
    const [x, z] = aMetros(id, def.desde);
    const clave = `${grupo}-${pieza}`;
    const color = resaltada === clave ? 'amarillo' : grupo === 'fichas' ? jugada.equipo : 'gris';
    return (
      <ViroBox
        key={clave}
        position={[x, yFicha, z]}
        scale={[ladoFicha, altoFicha, ladoFicha]}
        materials={[color]}
        onClick={() => setResaltada((r) => (r === clave ? null : clave))}
        animation={
          def.pasos ? { name: nombreAnimacion(id, grupo, pieza), run: visible, loop: false } : undefined
        }
      />
    );
  };

  const [px, pz] = aMetros(id, jugada.pelota.desde);

  return (
    <ViroARImageMarker
      target={id}
      onAnchorFound={() => {
        setVisible(true);
        onEncontrado?.(id);
      }}
    >
      <ViroNode visible={visible}>
        {/* Cancha: tapa la imagen para que se lea bien la jugada */}
        <ViroQuad position={[0, 0.001, 0]} rotation={[-90, 0, 0]} width={ancho} height={alto} materials={['cesped']} />
        {linea(0, 0, ancho * 0.94, 0.0008, 'medio')}
        {linea(-w * 0.94, 0, 0.0008, alto * 0.94, 'izq')}
        {linea(w * 0.94, 0, 0.0008, alto * 0.94, 'der')}
        {linea(0, -h * 0.94, ancho * 0.94, 0.0008, 'fondo1')}
        {linea(0, h * 0.94, ancho * 0.94, 0.0008, 'fondo2')}
        <ViroBox position={[0, 0.005 * k, -h - 0.001]} scale={[0.024 * k, 0.008 * k, 0.0015]} materials={['blanco']} />
        <ViroBox position={[0, 0.005 * k, h + 0.001]} scale={[0.024 * k, 0.008 * k, 0.0015]} materials={['blanco']} />

        <TextoRA texto={jugada.titulo} ancho={ancho} alto={0.012 * k} tamanio={28} escala={k} position={[0, 0.03 * k, -h]} />
        <TextoRA
          texto={texto}
          ancho={ancho * 1.2}
          alto={0.01 * k}
          tamanio={20}
          escala={k * 0.8}
          color="#ffd23f"
          position={[0, 0.018 * k, -h - 0.004]}
        />

        <BotonRA
          texto="REPETIR"
          onPress={() => setRepeticion((n) => n + 1)}
          position={[0, 0.004, h + 0.009 * k]}
          ancho={0.04 * k}
          alto={0.012 * k}
        />

        {/*
          Fichas y pelota al final y dentro de un nodo con "key":
          al cambiar la key se vuelven a crear en su posición inicial
          y la animación arranca de nuevo.
        */}
        <ViroNode key={`jugada-${repeticion}`}>
          {Object.entries(jugada.fichas).map(([pieza, def]) => ficha('fichas', pieza, def))}
          {Object.entries(jugada.rivales).map(([pieza, def]) => ficha('rivales', pieza, def))}
          <ViroSphere
            position={[px, 0.004 * k, pz]}
            radius={0.0035 * k}
            materials={['blanco']}
            animation={{ name: nombreAnimacion(id, 'pelota', 'pelota'), run: visible, loop: false }}
          />
        </ViroNode>
      </ViroNode>
    </ViroARImageMarker>
  );
}
