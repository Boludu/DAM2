# 01 · Introducción a los videojuegos

> **Fuentes:** presentación `U00_Introducción a los videojuegos/2023-24_Unidad 0 - Introducción a los Videojuegos.pptx` · presentación `U00_Introducción a los videojuegos/2022-23_Unidad 0 - Introducción a los Videojuegos - 22_23.pptx` · sin proyecto Unity
> **Versiones:** base 2023-24 (presentación más completa: 44 diapositivas, explicaciones por género y por rol, ejercicio) · añadido de 2022-23: Game Design Document, diseño de nivel, finalidad artística, subgéneros, diagrama Player/Computer del modelo interactivo
> **Anterior:** [00 · Presentación del curso](00-presentacion-del-curso.md) · **Siguiente:** [02 · Introducción a Unity (el editor)](02-introduccion-unity.md)

Tema teórico: no tiene proyecto Unity ni scripts. Es la unidad 0 del curso y presenta de forma general conceptos que se desarrollan en temas posteriores ([Game Feel](04-game-feel.md), [elementos de un videojuego](07-elementos-videojuego.md), [organización de un proyecto](10-organizacion-proyecto.md), [GDD](14-gdd.md) y [diseño de nivel](15-diseno-de-nivel.md)).

## Objetivos
- Diferenciar qué es un juego y qué es un videojuego.
- Resumir el objetivo de un videojuego en una sola frase y reconocer sus finalidades.
- Explicar el modelo interactivo persona-máquina (input, procesado, output).
- Situar los hitos principales de la historia de los videojuegos y clasificar un juego por género.
- Conocer los roles de un equipo de desarrollo y las pautas básicas para organizar un proyecto.
- Identificar los pilares del Game Feel y los elementos básicos de un videojuego.

## Teoría

### Qué es un juego
Un juego es una **actividad recreativa** que:
- Establece ciertas **normas**, metas u objetivos.
- Implica la interacción de uno o más jugadores (requiere **mínimo 1 jugador**, curso 2022-23).
- Tiene una **condición de victoria**.
- Aporta beneficios educativos, sociales o cognitivos. Sus objetivos son la diversión y el entretenimiento, el aprendizaje y la mejora, y la superación.

La presentación lo ilustra con juegos que no son electrónicos: UNO, canicas, pilla-pilla de competición (World Chase Tag) y dominó.

### Qué es un videojuego
Un videojuego es una **forma de juego electrónico**:
- Se juega interactuando con una computadora o consola; se visualiza a través de una **pantalla** y se interactúa mediante **inputs o controladores** (curso 2022-23).
- Combina elementos visuales, auditivos e interactivos y ofrece una experiencia o un desafío.
- Existe una gran variedad de géneros, y cada género tiene diferentes tipos de jugabilidad, objetivos y mecánicas.
- Hay interacción con el entorno o con personajes, e incluye metas, misiones u objetivos. Puede incluir narrativa o historia, niveles, zonas de exploración, zonas de combate y acertijos.
- **Recompensa al jugador.**
- Puede tener aplicaciones más allá del ocio: educación, simulaciones, entrenamiento cognitivo y mejora de habilidades.

### Objetivo de un videojuego
- **Mantener el objetivo principal simple.**
- Se debe poder **resumir el videojuego en una frase**. Ejemplos de la presentación:
  - "Cuatro tortugas mutantes ninja luchan contra enemigos para defender y liberar la ciudad"
  - "Dos primates recuperan los plátanos que un cocodrilo malvado y sus secuaces robaron"

La diapositiva de apoyo muestra capturas de juegos con objetivos muy distintos (un Super Mario llegando a la bandera, un Pokémon, un GTA, Minecraft, un juego de fantasía oscura y Detroit: Become Human) para comentar en clase cuál es el objetivo de cada uno.

### Finalidad de un videojuego
| Finalidad | Qué busca |
| --- | --- |
| Exploración e inmersión | Entornos virtuales, mundos imaginarios; descubrir lugares, historias y personajes |
| Desafío y superación | Superar obstáculos, mejorar habilidades, sensación de logro y progreso |
| Narrativa y experiencia emocional | Involucrar emocionalmente al jugador, toma de decisiones, diferentes caminos a seguir |
| Socialización y competencia | Multijugador, cooperar y/o competir, trabajo en equipo |
| Simulación | Practicar habilidades específicas; experiencia que imita la realidad (o, según 2022-23, situaciones irreales o de fantasía) |
| Aprendizaje | Conceptos específicos, finalidad educativa |
| Arte (curso 2022-23) | Emocionar; despertar la creatividad y la imaginación |

### Modelo interactivo
El juego es un bucle entre una **persona** y una **máquina**. Cada lado tiene su propio input → procesado → output, y el output de uno es el input del otro.

```mermaid
flowchart LR
    subgraph Persona
        S["Input: sentidos"] --> C["Procesar estímulos y respuesta"]
        C --> R["Output: respuesta (manos, brazos, pies)"]
    end
    subgraph Máquina
        I["Input: controlador (botones, joystick, stick, mouse, dance pad, fit board...)"] --> P["Procesar: inputs recibidos, cálculo de físicas, cálculos programados, orden de renderizado"]
        P --> O["Output: emisión (render, sonido, vibración)"]
    end
    R --> I
    O --> S
```

![Modelo interactivo persona-máquina (2023-24)](img/01/modelo-interactivo.png)

En 2022-23 el mismo modelo se presentaba con un diagrama Player / Computer numerado: 1. Senses (input: vista, oído, tacto, propiocepción) → 2. Brain → 3. Muscles (output: manos, brazos, pies) → 4. Controller (input: joystick, Wiimote, ratón, DDR pad, Wii Fit board) → 5. Processor → 6. Display (output: pantalla, altavoces, motores de vibración, muelles del joystick y posición del ratón), que vuelve a los sentidos.

![Diagrama Player/Computer (2022-23)](img/01/modelo-interactivo-player-computer.jpg)

> [!NOTE] Ampliación
> La columna "Procesar" de la máquina es justo lo que hace un motor como Unity en cada fotograma: leer el input, calcular físicas, ejecutar los scripts y renderizar. Se ve en la práctica a partir del tema [05 · Programación básica](05-programacion-basica.md).

### Historia de los videojuegos
Línea temporal tal como aparece en las diapositivas (igual en ambos años):

| Época | Hitos |
| --- | --- |
| 1950-1960 | Alan Turing; 1er videojuego OXO (1952); Tennis for Two (1958); Spacewar! (1962) |
| 1970 | 1ª Arcade (1971); Atari (1972); Pong (1972); 1ª Consola (1972); Apple II (1972 en la diapositiva); primeras aventuras; Space Invaders (1978); Asteroids (1979) |
| 1980 | Pac-Man (1980); NES (1983) y Nintendo; Super Mario Bros y The Legend of Zelda; Commodore Amiga (1987); Game Boy (1989) |
| 1990 - actualidad | SNES (1990); Sega Megadrive (1990); Monkey Island e Indiana Jones (aventuras gráficas); Sega Saturn (1994); PlayStation (1994); Nintendo 64 (1996) |

![Historia 1950-1980](img/01/historia-1950-1980.png)
![Historia 1980-actualidad](img/01/historia-1980-actualidad.png)

> [!NOTE] Ampliación
> El Apple II salió a la venta en 1977, no en 1972 como indica la diapositiva. La "1ª Consola" de 1972 corresponde a la Magnavox Odyssey (la imagen la muestra, pero la diapositiva no la nombra).

### Géneros de videojuegos
Descripciones de 2023-24; los subgéneros entre paréntesis vienen de la clasificación de 2022-23.

| Género | Características |
| --- | --- |
| Aventura | Narrativa y exploración; historia, acertijos y lugares que descubrir; colección de ítems (aventura gráfica, RPG, survival/horror) |
| Acción | Velocidad, reflejos y habilidad (coordinación mano/vista); superar desafíos en tiempo real; combates o plataformas (arcade, plataformas, sigilo, beat 'em up / hack 'n' slash) |
| Disparos | Acción y combate armado, disparo de proyectiles; primera y tercera persona; apuntar y disparar (FPS, TPS, shoot 'em up) |
| Rol (RPG) | Asumir el papel de un personaje; toma de decisiones; mejora de habilidades; estrategia |
| Deportes | Simulación de deportes reales o ficticios; controlar o gestionar equipos o atletas (gestión deportiva) |
| Estrategia | Planificación y toma de decisiones; en tiempo real (RTS) o por turnos (tower defense) |
| Lucha | Combate uno contra uno; movimientos especiales y tácticas |
| Carreras | Competición con vehículos; llegar a la meta en el menor tiempo posible |
| Terror | Generar tensión y miedo; ambientes oscuros y amenazantes; elementos sobrenaturales |
| Mundo abierto | Exploración libre; entorno grande; combina varios géneros |
| Rompecabezas (puzzle) | Lógica; resolución de problemas o acertijos |
| Construcción y gestión de recursos | Administración de una ciudad, un parque...; gestión de finanzas, materiales... |
| Simulación | De vida, de mascota, de la realidad (relaciones, mascotas, vehículos) |
| Música y ritmo | Seguir el ritmo |
| Fiesta (curso 2022-23) | Minijuegos multijugador |
| Realidad virtual | — |
| Multijugador en línea (MMO) | — |

### Producción: roles de desarrollador
| Rol | Funciones |
| --- | --- |
| Producción | Contratar y construir el equipo, intervenir en el diseño, resolver disputas, gestionar el trabajo en equipo, balancear el presupuesto |
| Diseñador de videojuegos | Interviene en el diseño de personajes, mecánicas, niveles y narrativa; abarca varios campos de conocimiento; define la experiencia y el gameplay |
| Arte | 2D: concept art, storyboard, diseño de personajes, de entorno y de interfaz, texturas. 3D: modelador, animador, rigger. Artista técnico: integración, efectos (VFX), iluminación |
| Programación | Mecánicas (gameplay), software de desarrollo (tecnología), inteligencia artificial, efectos y shaders |
| Sonido | Compositor, diseñador de sonido |
| Otros | Guion; especialistas (arquitectura, psicología, física, historia...); testing y detección de errores; control de calidad (Quality Assurance) |

### Organización de un proyecto
- Separar el proyecto por secciones.
- Definir el proyecto previamente y conocer las limitaciones.
- Dividir los objetivos en objetivos más pequeños.
- Mantener actualizada la documentación (en 2022-23: "actualizar el Game Design Document").
- Mucha comunicación y creación de plazos de entrega (añadido en 2023-24).

El tema [10 · Organización de un proyecto](10-organizacion-proyecto.md) desarrolla este apartado.

### Game Design Document (curso 2022-23)
- Documento en **constante actualización** que sirve de **guía** para el desarrollo del videojuego.
- Ha de ser muy descriptivo y claro, porque es un documento para todo el equipo de desarrollo.
- Su contenido es variable; puede incluir historia y personajes, jugabilidad y métricas, diseño de niveles y arte.

Se trata en detalle en el tema [14 · GDD](14-gdd.md).

### Diseño de nivel (curso 2022-23)
Objetivos del diseño de nivel:
- Proporcionar al jugador un objetivo.
- Generar una buena experiencia de juego.
- Guiar al jugador.
- Hacer que la línea argumental avance correctamente.
- Crear una curva de dificultad.

Se trata en detalle en el tema [15 · Diseño de nivel](15-diseno-de-nivel.md).

### Game Feel
El Game Feel es lo que produce la inmersión del jugador, la diversión y el entretenimiento: una experiencia satisfactoria y envolvente. Se apoya en tres pilares:

| Pilar | En qué consiste |
| --- | --- |
| Control en tiempo real | Interacción directa; aprender y mejorar habilidades; sensación de control |
| Espacio simulado | Inmersión espacial; extensión de los sentidos y de la identidad |
| Pulido | Completa el videojuego y la experiencia; elementos que atraen al jugador |

Se amplía en el tema [04 · Introducción al Game Feel](04-game-feel.md).

### Elementos de un videojuego
- **Entorno virtual** (escenario).
- **Entidad jugable**: el Player y el control de escena (controlador).
- **Cámara**: controlada (por el jugador) o independiente.
- **Iluminación** (luces).

![Elementos de un videojuego](img/01/elementos-videojuego.png)

Cada elemento se implementa en Unity en el tema [07 · Elementos de un videojuego](07-elementos-videojuego.md).

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Juego | Actividad recreativa con normas, objetivos, uno o más jugadores y condición de victoria |
| Videojuego | Juego electrónico que se ve en una pantalla y se controla con inputs, combinando elementos visuales, auditivos e interactivos |
| Objetivo principal | Meta del juego; debe ser simple y resumible en una frase |
| Modelo interactivo | Bucle persona-máquina: input, procesado y output en cada lado |
| Género | Clasificación de un videojuego según su jugabilidad, objetivos y mecánicas |
| Game Design Document | Documento vivo y descriptivo que guía a todo el equipo durante el desarrollo |
| Diseño de nivel | Disciplina que da objetivo, guía al jugador y construye la curva de dificultad |
| Game Feel | Sensación de juego basada en control en tiempo real, espacio simulado y pulido |
| Entidad jugable | El Player y el control de la escena |

## Ejercicios
**Ejercicio 0 · Análisis de videojuego** (curso 2023-24). Elige un videojuego y responde:
1. Resume el videojuego en una sola frase.
2. Explica brevemente el contexto o la historia del videojuego.
3. ¿A qué género pertenece y qué subgéneros podría contener?
4. Mecánicas del videojuego (principales o secundarias destacables).
5. Descripción del personaje principal: ¿qué destaca de este personaje?
6. ¿Cómo es la cámara? ¿Qué plano utiliza?
7. ¿Qué estética tiene el videojuego? ¿Cómo juega con los colores o la iluminación?
8. ¿Qué destacarías de la jugabilidad o del diseño de niveles?
9. Si hubieras participado en la producción, ¿qué te gustaría haber hecho en este videojuego?
10. Reflexión: ¿qué quiere transmitir o reflejar el videojuego?
