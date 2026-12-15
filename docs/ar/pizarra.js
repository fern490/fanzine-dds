/**
 * Componente A-Frame "pizarra": dibuja la cancha 3D sobre una página del
 * fanzine y anima la jugada que está en jugadas.js.
 *
 * MindAR pone el centro de la imagen en (0, 0, 0). La imagen mide 1 de ancho
 * y 0,75 de alto (es 4:3). El eje Z sale del papel hacia la cámara.
 */
(function () {
  const ALTO_IMG = 0.75;
  const COLORES = {
    granate: '#a50044',
    rojo: '#e5484d',
    azul: '#1f4fd1',
    rival: '#c9ced6',
    resaltado: '#ffd23f',
    cesped: '#14703c',
    blanco: '#ffffff',
  };

  // Coordenadas de pizarra (-1..1) → coordenadas de la imagen
  const aImagen = ([x, z]) => [x * 0.5 * 0.9, -z * (ALTO_IMG / 2) * 0.9];

  const suave = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  // Posición de una ficha en el instante t (ms) según sus pasos
  function posicion(def, t) {
    let actual = def.desde;
    for (const paso of def.pasos || []) {
      if (t < paso.t) return actual;
      if (t < paso.t + paso.d) {
        const k = suave((t - paso.t) / paso.d);
        return [actual[0] + (paso.a[0] - actual[0]) * k, actual[1] + (paso.a[1] - actual[1]) * k];
      }
      actual = paso.a;
    }
    return actual;
  }

  function crear(padre, tag, attrs) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    padre.appendChild(el);
    return el;
  }

  const plano = (padre, x, y, w, h, z = 0.006, color = COLORES.blanco) =>
    crear(padre, 'a-plane', { position: `${x} ${y} ${z}`, width: w, height: h, material: `color: ${color}; shader: flat` });

  AFRAME.registerComponent('pizarra', {
    schema: { id: { type: 'string' } },

    init() {
      const jugada = window.JUGADAS[this.data.id];
      this.jugada = jugada;
      this.inicio = null;
      this.ultimoTexto = -1;
      this.piezas = [];
      const raiz = this.el;

      // Cancha (tapa la imagen para que la jugada se lea bien)
      crear(raiz, 'a-plane', {
        position: '0 0 0.003', width: 1, height: ALTO_IMG,
        material: `color: ${COLORES.cesped}; shader: flat; opacity: 0.92; transparent: true`,
      });
      const w = 0.47, h = ALTO_IMG / 2 - 0.02, g = 0.006;
      plano(raiz, 0, h, w * 2, g); plano(raiz, 0, -h, w * 2, g);
      plano(raiz, -w, 0, g, h * 2); plano(raiz, w, 0, g, h * 2);
      plano(raiz, 0, 0, w * 2, g);
      crear(raiz, 'a-ring', { position: '0 0 0.006', 'radius-inner': 0.06, 'radius-outer': 0.066, material: 'color: #fff; shader: flat' });
      for (const s of [1, -1]) {
        plano(raiz, 0, s * (h - 0.06), 0.3, g); // línea del área
        plano(raiz, -0.15, s * (h - 0.03), g, 0.06);
        plano(raiz, 0.15, s * (h - 0.03), g, 0.06);
        crear(raiz, 'a-box', { position: `0 ${s * (h + 0.01)} 0.03`, width: 0.14, height: 0.012, depth: 0.06, material: 'color: #fff; shader: flat' });
      }

      // Fichas: propias del color del equipo, rivales grises
      for (const grupo of ['fichas', 'rivales']) {
        for (const [nombre, def] of Object.entries(jugada[grupo])) {
          const color = grupo === 'fichas' ? COLORES[jugada.equipo] : COLORES.rival;
          const [x, y] = aImagen(def.desde);
          const el = crear(raiz, 'a-box', {
            class: 'tocable', position: `${x} ${y} 0.075`, width: 0.07, height: 0.07, depth: 0.14,
            material: `color: ${color}; shader: flat`,
          });
          // Tocar una ficha la resalta en amarillo (y otra vez la vuelve a su color)
          let resaltada = false;
          el.addEventListener('click', () => {
            resaltada = !resaltada;
            el.setAttribute('material', 'color', resaltada ? COLORES.resaltado : color);
          });
          this.piezas.push({ el, def, z: 0.075 });
        }
      }
      const [bx, by] = aImagen(jugada.pelota.desde);
      const pelota = crear(raiz, 'a-sphere', { position: `${bx} ${by} 0.03`, radius: 0.028, material: 'color: #fff; shader: flat' });
      this.piezas.push({ el: pelota, def: jugada.pelota, z: 0.03 });

      raiz.addEventListener('targetFound', () => {
        window.HUD && window.HUD.encontrada(this);
        if (this.inicio === null) this.reiniciar();
      });
      raiz.addEventListener('targetLost', () => window.HUD && window.HUD.perdida(this));
    },

    reiniciar() {
      this.inicio = performance.now();
      this.ultimoTexto = -1;
    },

    tick() {
      if (this.inicio === null) return;
      const t = performance.now() - this.inicio;
      for (const p of this.piezas) {
        const [x, y] = aImagen(posicion(p.def, t));
        p.el.object3D.position.set(x, y, p.z);
      }
      // Texto que explica el momento de la jugada
      let i = -1;
      this.jugada.textos.forEach((tx, k) => { if (t >= tx.t) i = k; });
      if (i !== this.ultimoTexto) {
        this.ultimoTexto = i;
        window.HUD && window.HUD.texto(this, i >= 0 ? this.jugada.textos[i].texto : '');
      }
    },
  });
})();
