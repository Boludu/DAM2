# 04 · Introducción al Game Feel

> **Fuentes:** presentación `U02_Introducción al Game Feel/2021-22_Unidad 2_Introducción al Game Feel.pdf` · sin proyecto Unity
> **Versiones:** solo 2021-22 (único año con este tema)
> **Anterior:** [03 · Componentes de Unity](03-componentes-unity.md) · **Siguiente:** [05 · Programación I: variables, operaciones, condicionales y funciones](05-programacion-basica.md)

> [!NOTE]
> Este tema es teórico: no tiene proyecto Unity ni scripts. La presentación tiene poco texto; buena parte del contenido está en diagramas (tomados de la bibliografía, Swink 2008), que se describen aquí.

## Objetivos
- Entender el bucle usuario-máquina y el Game Loop (inputs, lógica, dibujado) y qué son los FPS.
- Definir el Game Feel y distinguir sus dos tipos de sensaciones: kinestética y *juice*.
- Conocer los tres bloques del Game Feel: control a tiempo real, espacio simulado y pulido, y las experiencias que produce cada uno.
- Saber qué son las métricas de un juego y cómo sirven de guía al equipo, con el ejemplo de Super Mario 64.

## Teoría

### Bucle usuario-máquina y Game Loop
Un videojuego funciona como un bucle continuo entre el jugador y la máquina:

![Bucle usuario-máquina](img/04/bucle-usuario-maquina.png)

El diagrama de la presentación divide el bucle en seis pasos:

| Lado | Paso | Ejemplos |
| --- | --- | --- |
| Jugador | 1. Sentidos (input) | vista, oído, tacto, propiocepción |
| Jugador | 2. Cerebro | decide qué hacer |
| Jugador | 3. Músculos (output) | manos, brazos, pies |
| Máquina | 4. Controlador (input) | joystick, Wiimote, ratón, alfombra DDR, Wii Fit Board |
| Máquina | 5. Procesador | ejecuta el juego |
| Máquina | 6. Display (output) | pantalla, altavoces, motores de vibración, muelles del joystick / posición del ratón |

Cada salida de la máquina (pantalla, sonido, vibración) llega a un sentido del jugador (vista, oído, tacto, propiocepción), y cada salida del jugador (manos, brazos, pies) entra por un controlador.

Del lado de la máquina, ese bucle es el **Game Loop**: en cada vuelta procesa eventos, ejecuta la lógica, las físicas, el audio, la sincronización en red, la animación, renderiza, etc. Resumido en tres pasos:

```mermaid
flowchart LR
    A[Comprobar inputs] --> B[Actualizar lógica] --> C[Dibujar resultado] --> A
```

**FPS** (fotogramas por segundo): la presentación lo relaciona con el tiempo que tarda en renderizarse el proceso, es decir, cuántas vueltas del bucle se dibujan cada segundo.

> [!NOTE] Ampliación
> En Unity, este bucle es el que llama cada fotograma a `Update` (y a intervalos fijos a `FixedUpdate` para las físicas). Se verá en los temas de programación.

### Qué es el Game Feel
El Game Feel es **cómo se siente un juego**. Hay dos tipos de sensaciones:

| Tipo | Qué es | Ejemplos |
| --- | --- | --- |
| **Kinestética** | La sensación física que transmite el juego | control del personaje, animaciones, SFX, VFX, movimiento de cámara |
| **Juice** | El feedback que el jugador recibe del videojuego | |

### Los tres bloques: control a tiempo real, espacio simulado y pulido
El Game Feel se apoya en tres bloques. La presentación los dibuja como un diagrama de Venn de tres círculos: el **ideal** está en la intersección de los tres.

- **Control a tiempo real**
  - Interacción directa.
  - *Skill learning* y *flow*. Sensación de control.
- **Espacio simulado**
  - Inmersión espacial.
  - Extensión de los sentidos y de la identidad.
- **Pulido**
  - Completa el videojuego y la experiencia.
  - Elementos que atraen al jugador.

El diagrama de Swink une cada bloque (*building blocks*) con las experiencias que produce:

![Bloques del Game Feel y experiencias](img/04/bloques-game-feel.png)

```mermaid
flowchart TD
    RTC[Real-time control] --> SL[Skill and learning]
    RTC --> ASC[Aesthetic sensation of control]
    SL --> FLOW[Flow]
    ASC --> FLOW
    POL[Polish] --> ASC
    POL --> APP[Appeal]
    POL --> UPR[Unique physical reality]
    SS[Simulated space] --> SI[Spatial immersion]
    SI --> ES[Extend senses]
    SI --> EI[Extend identity]
    SI --> UPR
```

### Métricas
Las métricas **definen mediante parámetros todas las mecánicas** que se implementan. Hay que diseñarlas teniendo muy en cuenta los inputs y el game feel, y sirven de guía para el equipo (por ejemplo, cuánto debe durar una animación).

Ejemplo de tabla de métricas de la presentación (u = unidades):

![Tabla de métricas](img/04/tabla-metricas.png)

| Métrica | Valor |
| --- | --- |
| Height | 1 u |
| Width | 0.5 u |
| Run · Running | 5 u/s |
| Run · Running Fast | 8 u/s |
| Jump Height · Jump | 2 u |
| Jump Height · While Jump | 4 u |
| Jump Distance · Jump | 4 u (Running) · 8 u (Running Fast) |
| Jump Distance · While Jump | 6 u (Running) · 10 u (Running Fast) |
| Special Jump · Double Jump / Wall Jump | "The same" |
| Falling · Gravity | -20 u/s · 0.25 u |

#### Ejemplo: Super Mario 64
La presentación ilustra las métricas con Super Mario 64:

![Métricas de Super Mario 64](img/04/metricas-mario64.png)

- **Mando de N64**: los botones numerados (D-pad, botones C, A, B, Start, Z debajo) y el *thumbstick*.
- **Giro del personaje**: si el cambio de dirección es menor de 90°, Mario gira gradualmente hacia la nueva dirección; si es mayor de 90°, se para, planta el pie y se da la vuelta.
- **Lectura del stick**: la posición del *thumbstick* se convierte en un par de valores entre -1 y 1, por ejemplo `(-0.51, 0.78)`.
- **Curva del salto**: altura (en "Marios") frente a tiempo (segundos). Se aplica una velocidad vertical hacia arriba una sola vez; el punto más alto (*apex*, velocidad vertical cero) llega hacia los 0,6 s y el salto termina hacia los 1,05 s.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Bucle usuario-máquina | Ciclo sentidos → cerebro → músculos → controlador → procesador → display → sentidos |
| Game Loop | Bucle del juego: comprobar inputs, actualizar lógica, dibujar resultado |
| FPS | Fotogramas por segundo; depende del tiempo que tarda en renderizarse el proceso |
| Game Feel | Cómo se siente un juego |
| Kinestética | Sensación física que transmite el juego (control, animaciones, SFX, VFX, cámara) |
| Juice | Feedback que el jugador recibe del juego |
| Control a tiempo real | Interacción directa; da aprendizaje, *flow* y sensación de control |
| Espacio simulado | Da inmersión espacial y extiende los sentidos y la identidad del jugador |
| Pulido | Elementos que completan la experiencia y atraen al jugador |
| Métricas | Parámetros que definen las mecánicas y guían al equipo |

## Bibliografía
- Swink, S. (2008). *Game Feel*. Amsterdam University Press.
