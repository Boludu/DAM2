# 14 · Game Design Document (GDD)

> **Fuentes:** presentaciones `U05_Diseño de videojuegos/2024-25_Unidad 5 - GameDesignDocument.pptx`, `U07_GDD y Diseño de Nivel/2023-24_Unidad 7 - GameDesignDocument.pptx`, `2022-23_U7_GameDesignDocument.pptx`, `2021-22_U7_GameDesignDocument.pptx` · plantillas `_General/2021-22_[Plantilla] Resumen - GDD Proyecto 2D_.docx`, `_General/2025-26__[Plantilla] Resumen - GDD Proyecto 2D_.docx`, `U07_GDD y Diseño de Nivel/2021-22_Examples/Plantilla_Kori_GDD.docx` · ejemplos `U07_GDD y Diseño de Nivel/2021-22_Examples/` (Super Mario, DOOM Bible, Grand Theft Auto) y GDD de alumnos 2024-25 (`U05_Diseño de videojuegos/`) · sin proyecto Unity
> **Versiones:** base 2024-25 (la más reciente, añade el bloque de Métricas) · añadido de 2023-24: enunciado de las entregas (hoja única y diez hojas) · 2022-23: idéntica a 2023-24 salvo detalles de puntuación (en la entrega pone "Mecánicas y métricas") · añadido de 2021-22: detalles de la estructura (ESRB, flujo de juego, concept art, referencias), consejos y ejercicio de workflow · plantillas 2021-22 y 2025-26: idénticas
> **Anterior:** [13 · SpriteShape](13-spriteshape.md) · **Siguiente:** [15 · Diseño de nivel](15-diseno-de-nivel.md)

> [!NOTE]
> Este tema es de diseño: no tiene proyecto Unity ni scripts. Todo el contenido sale de las presentaciones, las plantillas y los ejemplos de GDD.

## Objetivos
- Explicar qué es un Game Design Document y para qué lo usa el equipo.
- Distinguir las fases de redacción: hoja única, diez hojas y GDD completo.
- Aplicar un formato legible (APA como base) al documento.
- Organizar un GDD por apartados: portada, resumen, personajes, mecánicas, mundo y nivel, mecanismos, enemigos y referencias.
- Definir métricas de las mecánicas y usarlas para el diseño de nivel.
- Rellenar la plantilla de resumen de GDD del proyecto 2D del curso.

## Teoría

### Qué es el GDD
- El GDD es el documento que **define todos los elementos y características** de un videojuego.
- Da una descripción detallada; su **extensión depende de la complejidad** del juego.
- **Cambia constantemente** durante la producción: es un documento vivo que se actualiza (2021-22: "se actualiza constantemente").
- **Todo el equipo participa** en su creación, y a la vez todo el equipo lo usa como guía.
- **No hay un estándar**: hay muchos formatos y estructuras posibles. Lo que no se negocia es que sea **completamente legible y fácil de entender**.

### Fases: de la hoja única al GDD completo
Antes de tener el GDD completo hay pasos previos:

| Fase | Contenido |
| --- | --- |
| **Hoja única** | Una sola hoja que resume el videojuego. Destaca lo importante y debe resultar interesante. |
| **Diez hojas** | Más contenido: intenta explicar cada parte del videojuego. |
| **GDD completo** | Toda la documentación. |

```mermaid
flowchart LR
    A[Hoja única] --> B[Diez hojas] --> C[GDD completo]
```

### Formato
No hay un formato obligatorio, pero hay que **fijar uno antes de empezar**. El formato **APA** es buena opción porque se usa en muchos tipos de documentos:

| Aspecto | Norma |
| --- | --- |
| Fuentes | Arial, Calibri, Helvetica o Times New Roman. No combinar más de dos fuentes. |
| Tamaño | 12 puntos para el cuerpo, mayor en los títulos (2021-22: títulos de 22 puntos como máximo). |
| Márgenes | 2,54 cm. |
| Sangría e interlineado | Sangría de 1,27 cm, interlineado doble. |
| Páginas | Numeradas. |
| Redacción | Ortografía, gramática y puntuación correctas. |

![Página en formato APA con márgenes de 2,54 cm](img/14/formato-apa-margenes.png)

### Estructura
Tampoco hay una estructura fija. La que propone el curso es:

1. Portada y título
2. Resumen del videojuego
3. Personajes (Player)
4. Mecánicas
5. Mundo y diseño de nivel
6. Mecanismos
7. Enemigos
8. Referencias (en la entrega de diez hojas y en la versión 2021-22)

#### Portada y título
- Aspecto profesional.
- Título del videojuego.
- Logo, imagen del juego o portada (artwork).
- Fecha de lanzamiento (estimada).
- Edad a la que va dirigido / público objetivo. En 2021-22 se pide la **clasificación ESRB** deseada.
- Plataformas de distribución.
- (2021-22) Breve resumen y género del videojuego.

#### Resumen del videojuego (plan de juego)
- **Historia**: varios párrafos. No va dirigido al público, así que **incluye el desenlace** (2021-22: comienzo, nudo y desenlace).
- **Gameplay**: qué tipo de gameplay ofrece el juego: género o géneros, tipo de cámara, mecánicas destacables, cómo se relaciona con la historia, personajes, localizaciones… Hay que resaltar lo más importante.
- **Flujo de juego** (2021-22): cómo avanza el protagonista por el juego.

#### Personajes
- Descripción del personaje principal: diseño, historia, personalidad.
- Habilidades del personaje.
- (2021-22) Información de contexto y trasfondo, relación con las mecánicas y **concept art** del personaje.

#### Mecánicas
- Qué **controles** se van a usar. En 2021-22 se pide un **esquema de inputs** que diga qué ejecuta cada tecla o botón:

  ![Esquema de inputs de teclado y ratón (Ori)](img/14/esquema-inputs.png)

- Explicación detallada de las mecánicas, **principales** y **secundarias**.
- Influencia de las mecánicas en la historia.
- Relaciones entre mecánicas.
- **Métricas** (ver más abajo). En 2021-22: "hoja de métricas en relación a sus mecánicas".

#### Mundo y diseño de nivel
- Descripción del mundo en el que se encuentra el jugador (2021-22: incluir assets o concept arts).
- Relación entre los entornos, o entre los entornos y la historia.
- Diseño de nivel: descripción del nivel y su diseño, mecanismos y trampas que contiene, bonificaciones o coleccionables. El diseño de nivel se desarrolla en el [tema siguiente](15-diseno-de-nivel.md).

#### Mecanismos
Objetos o mecanismos que el jugador encuentra a lo largo del juego. En 2021-22 se pide además explicar **las diferencias entre ellos** y si son dañinos o tienen otro efecto sobre el jugador.

| Tipo | Ejemplos |
| --- | --- |
| Mecanismos | Plataformas que se mueven, puertas, interruptores… |
| Obstáculos | Piedras que caen, pinchos, fuego… |
| Coleccionables | Premios, monedas, monedas especiales… |
| Potenciadores | Vida, maná, aumento de característica… |

La diapositiva lo ilustra con la tabla de coleccionables del GDD de ejemplo de Super Mario (imagen, nombre y efecto de cada objeto):

![Tabla de coleccionables de Super Mario Bros.](img/14/coleccionables-mario.png)

#### Enemigos
- Breve descripción del enemigo.
- Tipos de enemigos y sus habilidades.
- Los **jefes finales** también van aquí, con más peso que el resto porque son superiores a los demás enemigos.
- (2021-22) Diseño, comportamiento, contexto en la historia, motivaciones; imagen o concept art; y, como con el jugador, **mecánicas y métricas** del enemigo.

#### Referencias (2021-22)
- Anotar o incluir imágenes de los referentes.
- Clasificarlas y ordenarlas según el índice del GDD.
- Cuanta más variedad y cantidad, mejor.

### Métricas (2024-25)
Las métricas son **indicadores cuantitativos** que miden aspectos concretos del juego. Son útiles para el diseño de nivel porque ayudan en:
- la toma de decisiones,
- la detección de áreas de mejora,
- el cumplimiento de los objetivos del juego.

Pasos para implementarlas:

```mermaid
flowchart LR
    A[Determinar mecánicas] --> B[Diseño de inputs] --> C[Análisis de mecánicas y ajuste constante]
    C --> D[Registro de valores] --> E[Pulido y mejora] --> F[Aplicación al diseño de nivel]
```

El ejemplo de la diapositiva mide los saltos del personaje en unidades de la cuadrícula: **salto vertical**, **salto sin carrera** (sube 2 unidades) y **salto con carrera** (cruza un hueco de 5 unidades). Con esos valores se sabe qué altura de pared o qué anchura de foso puede superar el jugador.

![Métricas de salto: vertical, sin carrera (2 unidades) y con carrera (5 unidades)](img/14/metricas-salto.png)

### Ejemplos de GDD
Las presentaciones terminan con páginas de GDD reales de alumnos. Muestran, por ejemplo, un mapa de nivel con leyenda (portal, plataforma de velocidad, plataforma de salto, caída de rocas, obstáculos, hazards) y una descripción por zonas, o fichas de mecanismos y enemigos con texto e imagen:

![Ejemplo: mapa de la primera vuelta de un nivel con leyenda](img/14/ejemplo-mapa-nivel.jpg)

![Ejemplo: diseño de un mecanismo de salto y de un enemigo torreta](img/14/ejemplo-mecanismos.jpg)

Material de ejemplo en las carpetas del curso (solo se resume su estructura):
- **2021-22** (`2021-22_Examples/`): GDD de *Super Mario Bros.* (ingeniería inversa del diseño), la *DOOM Bible* (documento de diseño original de DOOM) y un documento de *Grand Theft Auto*.
- **2024-25** (`U05_Diseño de videojuegos/`): tres GDD de alumnos (*Lotte's*, *GDD v03 - Grupo C*, *The Line*). Todos siguen una estructura parecida: portada, **control de versiones**, índice, introducción (concepto, propósito y público, plataformas, referencias), gameplay y mecánicas (con controles y estadísticas/métricas), personajes y enemigos, aspecto gráfico o diseño, interfaz y niveles.

### Plantillas del curso
#### Plantilla de resumen de GDD del proyecto 2D
Es la plantilla del curso para el proyecto 2D (idéntica en 2021-22 y 2025-26). Sus apartados:

| Apartado | Subapartados |
| --- | --- |
| **Título** | — |
| **Resumen** | — |
| **Personajes** | Personaje principal · Enemigos · Coleccionable |
| **Mecánicas** | Mecánicas de personaje · Mecánicas de enemigos · Mecánicas de mundo |
| **Extras** | Ideas |
| **Referencias** | Tabla con columnas Título · Tipo de Referencia · Descripción |

#### Plantilla de ejemplo: Kori (2021-22)
`Plantilla_Kori_GDD.docx` es un GDD de ejemplo ya relleno (un juego de plataformas 2.5 de aventura, exploración y acción). Sirve de modelo de cómo se aplica la estructura:
- **Resumen y fecha**: una frase sobre la historia y el género, y la fecha de una beta con el primer nivel.
- **Plan de juego**: Historia y *Game Flow* (cómo avanza el jugador, dónde aprende habilidades nuevas, qué coleccionables le guían).
- **Personajes**: protagonista (edad, aspecto, personalidad, trasfondo, habilidades: salto, doble salto y ataque) y personajes secundarios.
- **Mecánicas**: movimiento, salto, doble salto y ataque descritos uno a uno; tabla de **inputs** (WASD mover, SPACE saltar, SPACE en el aire doble salto, K ataque básico, E activar, ESC pausa…).
- **Métricas** en tablas: tamaño del personaje (altura 1 u, anchura 0.5 u), movimiento (8 u/s, altura de salto 2 u, distancia de salto 7 u, doble salto +2 u), combate (daño y *timing* de cada ataque) y física (gravedad -35 u/s).
- **Mundo**: mecanismos (interruptor, plataformas activables, plataformas flotantes) y peligros (corrientes de agua).
- **Enemigos**: enemigo básico que patrulla y persigue al detectar al jugador.
- **Referencias**: ordenadas por apartado (historia, personajes, mecánicas, mundo, enemigos).

### Consejos (2021-22)
- Una buena idea puede salir de cualquier sitio.
- Toma una decisión y síguela a rajatabla.
- Ponte al día con frecuencia.
- Habla con tus compañeros.
- Ataca primero los aspectos difíciles.
- Confía en tus instintos. No confíes en tus instintos. Aprende a diferenciar cuándo aplicar cada cosa.
- Respeta las habilidades de tus compañeros y ten en cuenta sus limitaciones.
- Guarda a menudo y siempre.
- Sé organizado.
- Prepárate.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| GDD | Documento que define todos los elementos y características de un videojuego; lo crea y lo usa todo el equipo. |
| Hoja única | Resumen del juego en una página que destaca lo más importante. |
| Diez hojas | Versión ampliada que explica cada parte del juego. |
| Formato APA | Formato de documento usado como base: 12 pt, márgenes de 2,54 cm, sangría de 1,27 cm, interlineado doble, páginas numeradas. |
| Gameplay | Tipo de juego que se ofrece: género, cámara, mecánicas destacadas y su relación con la historia. |
| Mecánicas principales / secundarias | Acciones del jugador, ordenadas por importancia, con sus controles. |
| Métricas | Indicadores cuantitativos (alturas, distancias, velocidades, daño) que miden las mecánicas y guían el diseño de nivel. |
| Mecanismos / obstáculos / coleccionables / potenciadores | Tipos de objetos del mundo con los que interactúa el jugador. |
| Jefe final | Enemigo superior al resto, con más peso en el apartado de enemigos. |
| Referencias | Juegos, imágenes y obras que inspiran el diseño, ordenadas según el índice del GDD. |

## Ejercicios

### Entrega 1: hoja única (2022-23 / 2023-24)
Crear la hoja única del GDD del videojuego:
- **Formato**: APA como base. Hay libertad creativa, pero debe ser completamente legible.
- **Contenido**:
  - Título del videojuego.
  - Frase descriptiva: resumir el juego en una sola frase.
  - Información del juego: plataforma de publicación, público al que va dirigido y clasificación por edades.
  - Resumen: historia y gameplay, relacionando ambos.
  - Elementos destacables: aspectos del juego que destacan por encima del resto.
- **Extensión máxima**: una página.

### Entrega 2: GDD de diez hojas (2022-23 / 2023-24)
Crear el GDD del videojuego basado en las diez hojas:
- **Formato**: APA como base, con libertad creativa pero completamente legible.
- **Contenido**: los apartados de la teoría aplicados: portada y título, resumen del videojuego, personajes, mecánicas (2022-23: "mecánicas y métricas"), mundo y diseño de nivel, mecanismos, enemigos y referencias (búsqueda de referencias con explicación).
- **Extensión máxima**: una página por apartado más el índice.

### Workflow GDD y diseño de nivel (2021-22)
En 2021-22 el GDD se trabajaba junto con el diseño de nivel, en tres bloques hasta la entrega final de un **nivel jugable** (fechas de febrero a marzo de 2022):

| Bloque | Tareas |
| --- | --- |
| 1 | Definir los puntos más importantes del GDD · Definir el movimiento del player · Crear el movimiento del player |
| 2 | Diseñar el nivel · Entregar el diseño y revisarlo |
| 3 | Crear el nivel en Unity · Terminar de definir todos los puntos del GDD |

```mermaid
flowchart LR
    GDD[Game Design Document] --> M{Mecánicas} --> DN[Diseño de Nivel] --> EF[Entrega final: nivel jugable]
```

![Workflow del ejercicio GDD y diseño de nivel (2021-22)](img/14/ejercicio-workflow-2021.jpg)
