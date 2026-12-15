# Fanzine Fútbol · App de Realidad Aumentada

App móvil (React Native + Expo) del Proyecto Interáreas **"Fanzine Aumentado"**, parte de Desarrollo de Sistemas.
La cámara reconoce 3 páginas del fanzine impreso y sobre cada una aparece una **pizarra táctica 3D animada** con el estilo de juego de un equipo histórico:

| Página | Imagen | Equipo | Qué muestra |
|---|---|---|---|
| 2 | `pagina_barcelona.jpg` | Barça de Guardiola (2008–2012) | Juego de posición: triángulos, falso 9 y el hueco para el extremo |
| 4 | `pagina_liverpool.jpg` | Liverpool de Klopp (2015–2024) | Gegenpressing: presión inmediata tras pérdida y ataque directo |
| 6 | `pagina_inter.jpg` | Inter de Herrera (1960–1968) | Catenaccio: el líbero corta y sale el contragolpe |

Interacción: tocar una ficha la resalta en amarillo; el botón **REPETIR** vuelve a mostrar la jugada; abajo se va explicando cada momento.

## Cómo funciona

La RA es **WebAR**: corre en una página web ([`docs/ar/`](docs/ar)) con [MindAR](https://hiukim.github.io/mind-ar-js-doc/) (reconocimiento de imágenes) y A-Frame (3D). La app la abre en un `WebView` y le da permiso de cámara.
Así funciona en **cualquier celular con cámara**, sin necesitar ARCore ni ARKit. Necesita conexión a internet.

```
App (React Native)                       Página de RA (GitHub Pages)
 Inicio ─► Cámara ─► WebView  ─────────►  docs/ar/index.html
                                           ├─ targets.mind   imágenes registradas
                                           ├─ jugadas.js     las 3 jugadas
                                           └─ pizarra.js     cancha 3D y animación
```

## Puesta en marcha

1. **Dependencias**, en la carpeta raíz:
   ```bash
   bun install
   npx expo install react-native-webview
   ```
2. **Registrar las imágenes** (genera `docs/ar/targets.mind`, ver abajo).
3. **Publicar la página de RA:** en GitHub → Settings → Pages → *Build and deployment*: Source **Deploy from a branch**, Branch **main**, carpeta **/docs** → Save. A los minutos queda en `https://fern490.github.io/fanzine-dds/ar/`.
4. **Probar en el navegador del celular:** abrí esa dirección en Chrome, permití la cámara y apuntá al fanzine impreso. Si anda ahí, anda en la app.
5. **Compilar la app** con EAS:
   ```bash
   eas build --platform android --profile development   # para desarrollar (necesita npx expo start)
   eas build --platform android --profile preview       # APK que funciona solo, para la entrega
   ```

## Registrar las imágenes

La cámara sólo reconoce las imágenes que están en `docs/ar/targets.mind`.

1. Entrá al compilador oficial de MindAR: <https://hiukim.github.io/mind-ar-js-doc/tools/compile>
2. Subí las 3 imágenes de `assets/targets/` **en este orden** (el orden es el número de cada página para la app):
   1. `pagina_barcelona.jpg`
   2. `pagina_liverpool.jpg`
   3. `pagina_inter.jpg`
3. Tocá **Start**, esperá y descargá el archivo `targets.mind`.
4. Guardalo en `docs/ar/targets.mind`, hacé commit y push.

Si cambian un dibujo del fanzine, se repite este paso con la imagen nueva (la misma que se imprime).
Con WebAR no hace falta medir el tamaño impreso: el reconocimiento se ajusta solo.

**Qué hace a un buen marcador:** mucho detalle y contraste, nada simétrico, sin fondos lisos ni patrones que se repitan, papel mate.

## Cambiar las jugadas

Las tres jugadas están en [`docs/ar/jugadas.js`](docs/ar/jugadas.js), en coordenadas de pizarra (de -1 a 1): posición inicial de cada ficha, sus movimientos (cuándo arranca y cuánto dura) y los textos. Se guarda, se hace push y la app ya muestra el cambio (no hace falta recompilar).

## Estructura

```
App.js                      Navegación (Inicio → Cámara)
src/
  config.js                 Dirección de la página de RA
  tema.js                   Colores de la app
  pantallas/
    homepage.js             Pantalla de bienvenida con "Iniciar experiencia"
    camerapage.js           Permiso de cámara + WebView con la RA
docs/ar/                    Página de RA (se publica con GitHub Pages)
  index.html                Escena MindAR + interfaz
  pizarra.js                Componente A-Frame: cancha, fichas y animación
  jugadas.js                ★ Las 3 jugadas
  targets.mind              ★ Imágenes registradas (se genera, ver arriba)
assets/targets/             Imágenes de las páginas con RA (las mismas del fanzine)
eas.json                    Perfiles de compilación (development y preview)
```

## Versiones

Expo SDK 57 · React Native 0.86 · react-native-webview · MindAR 1.2.5 · A-Frame 1.5.0
