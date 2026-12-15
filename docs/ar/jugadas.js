/**
 * LAS TRES JUGADAS QUE SE ANIMAN SOBRE EL FANZINE
 * ---------------------------------------------------------------------------
 * Coordenadas "de pizarra", independientes del tamaño de la imagen:
 *   x: -1 = banda izquierda · 0 = centro · 1 = banda derecha
 *   z: -1 = arco de arriba (el que se ataca) · 1 = arco de abajo
 *
 * Cada ficha tiene:
 *   desde: [x, z]            posición inicial
 *   pasos: [{ a, t, d }]     a = [x, z] destino · t = cuándo arranca (ms) · d = duración (ms)
 * La pelota tiene sus propios pasos.
 * textos: lo que se lee sobre la cancha en cada momento (t en ms).
 *
 * Para cambiar una jugada alcanza con tocar los números de este archivo.
 * Lo usa la página de RA (docs/ar/index.html) a través de pizarra.js.
 */

window.JUGADAS = {
  // ---------------------------------------------------------------- Barça
  barcelona: {
    titulo: 'JUEGO DE POSICIÓN',
    equipo: 'granate',
    fichas: {
      central: { desde: [-0.3, 0.75] },
      busquets: { desde: [0, 0.35] },
      xavi: { desde: [0.35, 0.05] },
      iniesta: { desde: [-0.4, -0.05] },
      alves: { desde: [0.85, -0.2] },
      messi: { desde: [0, -0.6], pasos: [{ a: [0.05, -0.2], t: 1200, d: 900 }] },
      extremo: { desde: [-0.85, -0.55], pasos: [{ a: [-0.15, -0.8], t: 3000, d: 800 }] },
    },
    rivales: {
      central: { desde: [0, -0.75], pasos: [{ a: [0.05, -0.45], t: 1500, d: 800 }] },
      volante: { desde: [-0.1, 0.0], pasos: [{ a: [-0.3, -0.02], t: 700, d: 600 }] },
      lateral: { desde: [0.4, -0.4] },
    },
    pelota: {
      desde: [-0.3, 0.72],
      pasos: [
        { a: [0, 0.32], t: 0, d: 500 },
        { a: [-0.4, -0.08], t: 800, d: 500 },
        { a: [0.35, 0.02], t: 1500, d: 500 },
        { a: [0.05, -0.17], t: 2300, d: 500 },
        { a: [-0.15, -0.82], t: 3100, d: 500 },
        { a: [0, -1.02], t: 3900, d: 350 },
      ],
    },
    textos: [
      { t: 0, texto: 'Salida limpia desde el fondo' },
      { t: 1100, texto: 'Triángulos: siempre hay un pase libre' },
      { t: 2200, texto: 'Messi baja y el central lo sigue...' },
      { t: 3000, texto: '...y queda el hueco para el extremo' },
      { t: 3900, texto: '¡GOL!' },
    ],
  },

  // ------------------------------------------------------------ Liverpool
  liverpool: {
    titulo: 'GEGENPRESSING',
    equipo: 'rojo',
    fichas: {
      henderson: { desde: [0, 0.1], pasos: [{ a: [0.2, -0.1], t: 700, d: 500 }] },
      firmino: { desde: [0, -0.45], pasos: [{ a: [0.1, -0.33], t: 700, d: 500 }] },
      salah: {
        desde: [0.65, -0.5],
        pasos: [
          { a: [0.32, -0.28], t: 700, d: 500 },
          { a: [0.35, -0.78], t: 1500, d: 600 },
        ],
      },
      mane: { desde: [-0.65, -0.5] },
      alexanderArnold: { desde: [0.85, 0.2] },
    },
    rivales: {
      conPelota: { desde: [0.15, -0.25] },
      apoyo: { desde: [-0.35, -0.3] },
      volante: { desde: [0.45, 0.0] },
    },
    pelota: {
      desde: [0.82, 0.17],
      pasos: [
        { a: [0.15, -0.22], t: 0, d: 600 },
        { a: [0.1, -0.36], t: 1300, d: 250 },
        { a: [0.35, -0.8], t: 1700, d: 500 },
        { a: [0.05, -1.02], t: 2400, d: 300 },
      ],
    },
    textos: [
      { t: 0, texto: 'Se pierde la pelota...' },
      { t: 700, texto: '¡Presión inmediata! 3 contra 1' },
      { t: 1400, texto: 'Recuperación cerca del arco' },
      { t: 1800, texto: 'Rival desordenado: ataque directo' },
      { t: 2500, texto: '¡GOL!' },
    ],
  },

  // ---------------------------------------------------------------- Inter
  inter: {
    titulo: 'CATENACCIO',
    equipo: 'azul',
    fichas: {
      picchi: { desde: [0, 0.82], pasos: [{ a: [0.28, 0.72], t: 500, d: 500 }] },
      defensa1: { desde: [-0.45, 0.6] },
      defensa2: { desde: [0, 0.62] },
      defensa3: { desde: [0.45, 0.6] },
      facchetti: { desde: [-0.8, 0.5], pasos: [{ a: [-0.6, -0.4], t: 1300, d: 1400 }] },
      suarez: { desde: [0.1, 0.2] },
      mazzola: { desde: [0.3, -0.25], pasos: [{ a: [0.45, -0.78], t: 1700, d: 1000 }] },
    },
    rivales: {
      conPelota: { desde: [0.1, 0.35] },
      nueve: { desde: [0.35, 0.45], pasos: [{ a: [0.38, 0.62], t: 300, d: 600 }] },
      extremo: { desde: [-0.3, 0.4] },
    },
    pelota: {
      desde: [0.1, 0.32],
      pasos: [
        { a: [0.3, 0.7], t: 500, d: 500 },
        { a: [0.1, 0.18], t: 1200, d: 500 },
        { a: [0.45, -0.75], t: 2000, d: 700 },
        { a: [0.1, -1.02], t: 2900, d: 300 },
      ],
    },
    textos: [
      { t: 0, texto: 'El rival ataca: todos detrás de la pelota' },
      { t: 500, texto: 'El líbero barre y corta' },
      { t: 1200, texto: 'Salida rápida al cerebro' },
      { t: 2000, texto: 'Pelotazo al espacio: contragolpe' },
      { t: 3000, texto: '¡GOL!' },
    ],
  },
};
