# 08 · Diseño de interfaces (UI/UX)

> **Fuentes:** presentaciones `U03_Interfaz/2024-25_Unidad 3 - Interfaz.pptx`, `U04_Interfaz/2023-24_Unidad 4 - Interfaz.pptx`, `U04_Interfaz/2022-23_Unidad 4 - Interfaz.pptx`, `U04_Interfaz/2021-22_Unidad 4_Introducción_DiseñoInterfaz.pdf` · material de ejemplo `U03_Interfaz/2022-23_InterfaceDesign/Kepler_Interface_UI.pdf`, `U04_Interfaz/2023-24_U4_Interface_Design/Example_UI.pdf`, `Example_UX.pdf` · sin proyecto Unity
> **Versiones:** base 2024-25 (presentación más completa: añade regla de los tercios, herramientas y ejercicio) · 2023-24: idéntico a 2024-25 · 2022-23: mismo contenido con las diapositivas repartidas de otra forma · añadido de 2021-22: tipos de armonía cromática y ejemplos de fuentes legibles/ilegibles
> **Anterior:** [07 · Elementos de un videojuego: player, cámara, iluminación y entorno](07-elementos-videojuego.md) · **Siguiente:** [09 · Interfaz en Unity: Canvas y programación de UI](09-interfaz-unity.md)

> [!NOTE]
> Este tema es teórico: no tiene proyecto Unity ni scripts. La implementación de la interfaz en Unity (Canvas, botones, programación de UI) está en el tema [09 · Interfaz en Unity](09-interfaz-unity.md).

## Objetivos
- Definir qué es una interfaz y qué objetivos persigue en un videojuego.
- Distinguir interfaz física (inputs) e interfaz digital (menús e interfaz gráfica).
- Clasificar elementos de interfaz según su integración: diegetic, non-diegetic, spatial y meta.
- Diferenciar diseño UX (navegación) y diseño UI (aspecto gráfico).
- Aplicar criterios de diseño gráfico: color (60-30-10, psicología, armonía), composición, fuentes e iconos.
- Analizar la interfaz de un videojuego existente.

## Teoría

### ¿Qué es una interfaz?
Una interfaz es el medio que permite interactuar con una máquina, computadora o dispositivo. Permite un control más efectivo e intuitivo e incluye elementos como menús, ventanas, animaciones, colores y sonidos. Sus objetivos son:
- Navegación eficiente.
- Fácil de utilizar.
- Interacción agradable.

### Interfaces en videojuegos
En un videojuego la interfaz cumple los mismos requisitos: permite interactuar con el juego y debe ser **intuitiva, efectiva, fácil de utilizar y agradable**. Su diseño está ligado directamente al juego: animaciones y sonidos, estilo y paleta de color, estructura y fuentes utilizadas. Las diapositivas lo ilustran con Guitar Hero (interfaz integrada en el gameplay) y el menú de Persona 5 (estilo gráfico muy marcado, coherente con el juego).

Se distinguen dos partes:

#### Interfaz física (interacción con inputs)
- **Game Feel**: la experiencia del usuario al navegar por la interfaz. Requiere feedback intuitivo y agradable (animaciones, sonidos, transiciones, colores…) y transmite sensación de inmersión y control. Ver [04 · Game Feel](04-game-feel.md).
- **Diseño de inputs**:
  - **Ergonomía**: tener en cuenta la posición y distancia de botones y dedos (**Ley de Fitts**).
  - **Número de inputs**: "Más inputs equivale a más posibilidades pero también más errores involuntarios".

![Ergonomía de la mano y zonas de alcance en móvil](img/08/ergonomia-inputs.png)

El diagrama de la mano asigna funciones a cada dedo: el pulgar (flexible, buen alcance) para control y respuesta rápida; el índice (fuerte y rápido) para gatillo principal o mantener pulsado; el corazón para acciones secundarias de mantener; anular y meñique solo como apoyo (poca fuerza y alcance, no recomendados). Las pantallas de móvil muestran las zonas fáciles (verde, parte inferior), medias (amarillo) y difíciles (rojo, parte superior) de alcanzar según se use la mano izquierda, la derecha o ambas.

#### Interfaz digital
- **Menús**: muestran información y/o permiten modificarla.
  - Muestran información adicional y ajustan distintos tipos de opciones o características.
  - Pueden estar activos constantemente o en segundo plano, y se actualizan durante la partida.
  - **Arquitectura de información**: priorizar la información más importante.
- **Interfaz gráfica**: domina el aspecto gráfico.
  - **Estímulos**: información percibida o entendida rápidamente.
  - **Integración** respecto al mundo del juego:

| Tipo | ¿Existe en el mundo del juego? | ¿La percibe el avatar? | Descripción |
| --- | --- | --- | --- |
| Diegetic | Sí | Sí | Ofrece información dentro del mundo virtual; se puede interactuar con ella. |
| Non-diegetic | No | No | Fuera del mundo virtual; solo la percibe el jugador. |
| Spatial | Representada en el espacio 3D | No | Elementos en el espacio virtual, pero no percibidos por el avatar. |
| Meta | No | — | No existe en el mundo virtual, pero busca ser inmersiva. |

![Ejemplos de integración de interfaz](img/08/integracion-diegetic.png)

> [!NOTE] Ampliación
> Ejemplos habituales de cada tipo: diegetic, la barra de vida en la espalda del traje de Dead Space; non-diegetic, un HUD clásico con vida y munición en las esquinas; spatial, la silueta que marca dónde se colocará una construcción; meta, las salpicaduras de sangre o el desenfoque en pantalla al recibir daño.

### Diseño de interfaz: UX y UI
Para un buen diseño hay que buscar **claridad, satisfacción y efectividad**: la interfaz debe adaptarse al usuario, ser cómoda y agradable, y fácil de leer y comprender. Tiene dos vertientes:

| | Diseño UX (experiencia de usuario) | Diseño UI (interfaz de usuario) |
| --- | --- | --- |
| Qué define | La experiencia del usuario al navegar por la interfaz | Los aspectos gráficos y visuales de la interfaz |
| Enfoque | Usabilidad y facilidad de navegación: navegación sencilla, intuitiva, lógica | Guiar al usuario a través del diseño; inmersión y estética agradable |
| Tareas | Identificar necesidades, objetivos y expectativas de los usuarios; definir una estructura que mejore el recorrido del usuario | Diseño gráfico: color, proporción, fuentes, animaciones, iconos, estructura |

### Diseño gráfico

#### Color
El color es uno de los puntos más importantes del diseño: hay que pensar muy bien qué paleta usar antes de definirla, porque transmite emociones, define el tipo de juego y ayuda a guiar al jugador (curso 2021-22). Tres criterios:
- **Proporción 60-30-10**: repartir proporcionalmente el color. En el ejemplo de la diapositiva: 60 % color primario (fondo), 30 % secundario (texto) y 10 % de acento (botones).
- **Psicología**: los colores guían al usuario, afectan a su psicología y definen el tipo de juego o las emociones que se transmiten. La infografía de la diapositiva asocia, por ejemplo, rojo con dinamismo, pasión y peligro; azul con seriedad y calma; verde con naturaleza y frescura; amarillo con alegría y calidez; violeta con lujo y misterio; negro con poder y elegancia; gris con neutralidad.
- **Armonía**: disposición de los colores de forma atractiva y efectiva. Definir una paleta de colores y usar armonías cromáticas: monocromática, complementaria, análoga, split-complementaria, tríadas y tétradas (en 2021-22 también "compuestos"). Las paletas pueden extraerse de imágenes de referencia (fotogramas con su paleta debajo).

![Psicología del color, armonías y regla 60-30-10](img/08/color-psicologia-armonia.png)

#### Composición
- Priorizar los elementos importantes.
- Utilizar la **proporción áurea** (Golden Ratio, φ ≈ 1,618): la espiral áurea sirve para colocar los elementos principales de un menú, una web o una pantalla.
- **Regla de los tercios** (curso 2024-25).

![Proporción áurea aplicada a interfaces](img/08/proporcion-aurea.png)

#### Fuentes
- Usar fuentes legibles y agradables a la vista.
- El texto debe resaltar por encima del fondo.
- El título debe ser icónico y claro.

La presentación de 2021-22 compara fuentes adecuadas (marco verde: Sectar, Jambo, Arista, Arcane Nine, Api Nyala, Origin Tech) con fuentes poco legibles (marco rojo: Ginchiest, Wacamóler Caps, Ghastly Panic, Sweet Gentle, Flame On!).

![Fuentes legibles frente a poco legibles](img/08/fuentes.png)

#### Iconos
- Deben ser claros y agradables.
- Deben resaltar por encima del fondo o de los demás elementos.
- Evitar iconos sobrecargados de colores o formas.
- Añadir animaciones y sonidos.

Como ejemplos de menús principales, la presentación de 2021-22 muestra The Witcher 3, Fallout: New Vegas, Super Mario World y GTA San Andreas, entre otros.

### Herramientas
| Uso | Herramientas |
| --- | --- |
| Color | https://color.adobe.com/ · https://coolors.co/ |
| Fuentes | https://fonts.google.com/ · https://www.dafont.com/es/ · https://www.myfonts.com/es/pages/whatthefont |
| Iconos | https://www.flaticon.es/ |

## Material de ejemplo: documento de interfaz
Además de las presentaciones, el curso incluye ejemplos de documento de diseño de interfaz (no son lecciones):
- **Kepler_Interface_UI.pdf** y `Ejemplo_Interface_UX.jpg` (2022-23): paleta de color (fondo, detalles, texto), fuentes (título: AVA, texto: Roboto) y diagrama de flujo de pantallas con las transiciones de cada paso.
- **Example_UI.pdf** y **Example_UX.pdf** (2023-24), para el juego de ejemplo "Artibot": la UI define fuente (DHURJATI), paleta y botones (START GAME, CREDITS MENU, EXIT GAME, RESUME GAME, RESTART GAME, MAIN MENU, BACK); la UX describe cada pantalla en 16:9 (1920x1080 px), los inputs (confirmar, retroceder, datos, habilidad, start), sonidos y transiciones (fundido a negro, desenfoque, movimiento de cámara). El HUD de gameplay muestra vida, energía, habilidad y minimapa.

Flujo de pantallas del ejemplo Kepler (2022-23):

```mermaid
flowchart TD
    T[TitleScreen] -->|Press any key / Fade In - Fade out| M[MainMenu]
    M -->|Credits Button / mover cámara a la derecha| C[Credits Menu]
    C -->|Back key o left pad| M
    M -->|Exit Button| X[Close the game]
    M -->|Start Button / ChangeScene con fundido| G[InGame]
    G -->|movimiento de cámara| P[PauseMenu]
    P -->|Main Menu| M
    G -->|PlayerHealth <= 0| O[Game Over]
    O -->|Main Menu| M
```

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Interfaz | Medio para interactuar con una máquina; debe ser eficiente, fácil y agradable. |
| Interfaz física | Interacción mediante inputs: Game Feel y diseño de inputs. |
| Ley de Fitts | Criterio de ergonomía: posición y distancia de los botones respecto a los dedos. |
| Arquitectura de información | Priorizar la información más importante en los menús. |
| Diegetic / Non-diegetic / Spatial / Meta | Tipos de integración de la interfaz respecto al mundo del juego. |
| UX | Experiencia de navegación: usabilidad, estructura, recorrido del usuario. |
| UI | Aspecto gráfico: color, proporción, fuentes, iconos, animaciones. |
| Regla 60-30-10 | Reparto del color: 60 % primario, 30 % secundario, 10 % acento. |
| Armonía cromática | Combinación de colores atractiva (monocromática, complementaria, análoga…). |
| Proporción áurea | Proporción φ ≈ 1,618 usada para componer y priorizar elementos. |

## Ejercicios
**Ejercicio 9 · Estudio de una interfaz** (2024-25; mismo ejercicio en 2023-24):
- Elige la interfaz de un videojuego que desees analizar (se puede usar interfaceingame.com).
- Elige uno de los menús o pantallas y analiza:
  - ¿Cómo se mueve el jugador por esa interfaz?
  - ¿Qué controles utiliza?
  - ¿Qué sonidos se reproducen?
  - ¿Qué animaciones se ejecutan?
  - ¿Cómo se estructura el menú? Composición y proporciones.
  - Paleta de color y su porcentaje.
  - Fuente utilizada o similar.
  - Detalles que guían al jugador.
