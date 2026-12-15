# Fanzine Fútbol · App de Realidad Aumentada

App móvil (React Native + Expo) del Proyecto Interáreas **"Fanzine Aumentado"**, parte de Desarrollo de Sistemas.
La cámara reconoce 3 páginas del fanzine impreso y sobre cada una aparece una **pizarra táctica 3D animada** con el estilo de juego de un equipo histórico:

| Página | Marcador | Equipo | Qué muestra |
|---|---|---|---|
| 2 | `barcelona` | Barça de Guardiola (2008–2012) | Juego de posición: triángulos, falso 9 y el hueco para el extremo |
| 4 | `liverpool` | Liverpool de Klopp (2015–2024) | Gegenpressing: presión inmediata tras pérdida y ataque directo |
| 6 | `inter` | Inter de Herrera (1960–1968) | Catenaccio: el líbero corta y sale el contragolpe |

Interacción: tocar una ficha la resalta en amarillo para seguir a ese jugador; el botón **REPETIR** vuelve a mostrar la jugada. Arriba de la cancha se va explicando cada momento.

## Requisitos

- Celular **Android con ARCore** ("Google Play Services for AR") o **iPhone con ARKit** (iPhone 6s o posterior).
- Node 20 o posterior y, para compilar: Android Studio (Android) o Xcode en una Mac (iOS).
- **No funciona en Expo Go**: la librería de RA (`@reactvision/react-viro`) trae código nativo, así que hay que compilar un *development build*.

## Cómo correrla

```bash
bun install          # o: npm install  (actualiza el lockfile con la nueva librería)
npx expo prebuild --clean
npx expo run:android # con el celular conectado por USB y la depuración USB activada
# en Mac, para iPhone: npx expo run:ios --device
```

La primera compilación tarda. Después, mientras programás, alcanza con `npx expo start` y abrir la app que ya quedó instalada.

## Registrar las imágenes del fanzine (lo único que falta)

La app sólo reconoce imágenes **registradas en el código antes de abrir la cámara**. Eso está en [`src/RA/targets.js`](src/RA/targets.js).

1. Exportá la imagen de cada página aumentada (la misma que vas a imprimir) y guardala en `assets/targets/` con el mismo nombre que la de prueba:
   - `pagina_barcelona.jpg`
   - `pagina_liverpool.jpg`
   - `pagina_inter.jpg`
2. Imprimí el fanzine y **medí con una regla el ancho real** de cada imagen. Si no da 5,6 cm, cambiá `anchoCm` (y `altoCm`) en `targets.js`. La pizarra 3D se adapta sola al tamaño.
3. Volvé a compilar o recargá la app.

Las imágenes de prueba que ya están en el repo también aparecen en el Word del fanzine con el tamaño correcto: se puede imprimir y probar la app antes de tener las imágenes finales.

**Qué hace a un buen marcador:** mucho detalle y contraste, nada simétrico, sin fondos lisos ni patrones que se repitan, papel mate. Un dibujo con texto funciona mucho mejor que una foto de pasto verde.

## Cambiar las jugadas

Las tres jugadas están en [`src/RA/jugadas.js`](src/RA/jugadas.js), en coordenadas de pizarra (de -1 a 1), con la posición inicial de cada ficha, sus movimientos (cuándo arranca y cuánto dura) y los textos que aparecen. No hace falta tocar nada más.

## Estructura

```
App.js                      Navegación (Inicio → Cámara)
src/
  tema.js                   Colores de la app
  pantallas/
    homepage.js             Pantalla de bienvenida con "Iniciar experiencia"
    camerapage.js           Permiso de cámara + visor de RA + interfaz superpuesta
  RA/
    targets.js              ★ Registro de imágenes (marcadores)
    jugadas.js              ★ Las 3 jugadas (posiciones, tiempos y textos)
    recursos.js             Colores 3D y registro de animaciones
    EscenaFanzine.js        Escena de RA con los 3 marcadores
    marcadores/
      PizarraTactica.js     Pizarra 3D animada (una por equipo)
    componentes/            Piezas reutilizables (botón y texto 3D)
assets/
  targets/                  Imágenes que reconoce la cámara
```

## Ajustes finos

- **Letras 3D muy grandes o muy chicas:** cambiá `ESCALA_TEXTO` en `src/RA/componentes/TextoRA.js`.
- **No reconoce la página:** más luz, sin reflejos, acercá el celular a 15–20 cm, y revisá que `anchoCm` coincida con lo impreso.

## Versiones

Expo SDK 57 · React Native 0.86 · `@reactvision/react-viro` 3.1.1 (la última compatible con RN 0.86; desde la 3.2 pide RN 0.88 / Expo 58).
`@viro-community/react-viro` ya no se mantiene y no funciona con la New Architecture de React Native, por eso se reemplazó.
