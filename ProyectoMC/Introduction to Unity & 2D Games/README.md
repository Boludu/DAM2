# Videojuegos I · Realización de proyectos multimedia interactivos

> **[Guía rápida: crear un videojuego 2D en Unity](GUIA-RAPIDA.md)** — los pasos de un proyecto 2D en orden, con enlaces a cada sección.

Documentación del módulo 1090 (1.º GSA), unificada a partir de cinco ediciones del curso (2021-22 a 2025-26).
Cada tema junta la mejor versión de las diapositivas y del código de todos los años; lo que solo aparecía en un año se ha añadido indicando su origen.

**Versiones de Unity de los proyectos:** sobre todo 2020.3 (2021-22), 2021.3 (2022-23), 2022.3 (2023-24 y 2024-25) y Unity 6 (6000.x, 2025-26); algunos proyectos sueltos usan la versión del año anterior o siguiente.

## Temas

- [00 · Presentación del curso](00-presentacion-del-curso.md) — Presentación del módulo RPIM: objetivo (plataformas 2D en Unity), temario por año, metodología, herramientas y criterios de evaluación. *(2023-24, 2024-25, 2025-26)*
- [01 · Introducción a los videojuegos](01-introduccion-videojuegos.md) — Qué es un juego y un videojuego, objetivo y finalidad, modelo interactivo, historia, géneros, roles de desarrollo, organización, GDD, diseño de nivel, Game Feel y elementos básicos. *(2022-23, 2023-24)*
- [02 · Introducción a Unity (el editor)](02-introduccion-unity.md) — Editor de Unity: Hub y proyectos, carpetas, paneles (Project, Hierarchy, Scene, Inspector, Game, Console), menús clave, construcción de objetos padre-hijo y prefabs. *(2021-22, 2022-23, 2023-24, 2024-25, 2025-26)*
- [03 · Componentes de Unity](03-componentes-unity.md) — Componentes de Unity: GameObject, Transform, Rigidbody, Colliders, Camera, Light, partículas, audio, postprocesado y activar/desactivar componentes. *(2021-22, 2025-26)*
- [04 · Introducción al Game Feel](04-game-feel.md) — Bucle usuario-máquina y Game Loop, FPS, qué es el Game Feel (kinestética y juice, control a tiempo real, espacio simulado, pulido) y métricas de diseño con el ejemplo de Super Mario 64. *(2021-22)*
- [05 · Programación I: variables, operaciones, condicionales y funciones](05-programacion-basica.md) — Introducción a C# en Unity: estructura de un script, ciclo Awake/Start/FixedUpdate/Update/LateUpdate, variables, operaciones, condicionales y funciones. *(2021-22, 2022-23, 2023-24, 2024-25, 2025-26)*
- [06 · Programación II: Inputs y GetComponent](06-inputs-getcomponent.md) — Lectura de inputs (GetKey, GetButton, GetMouseButton, GetAxis/Raw, mousePosition, Input Manager) y acceso a componentes con Inspector, GetComponent, InChildren, InParent y FindObjectOfType. *(2022-23, 2023-24, 2024-25, 2025-26)*
- [07 · Elementos de un videojuego: player, cámara, iluminación y entorno](07-elementos-videojuego.md) — Elementos de un videojuego: diseño del player, tipos de cámara y Camera de Unity, entornos 3D/2D e iluminación (luces 3D, Light 2D, lightmaps). *(2021-22, 2022-23, 2023-24, 2024-25, 2025-26)*
- [08 · Diseño de interfaces (UI/UX)](08-diseno-interfaces.md) — Teoría de diseño de interfaces: interfaz física y digital, integración diegética, UX frente a UI, color (60-30-10, psicología, armonía), composición, fuentes, iconos y herramientas. *(2021-22, 2022-23, 2023-24, 2024-25)*
- [09 · Interfaz en Unity: Canvas y programación de UI](09-interfaz-unity.md) — Canvas, EventSystem, Rect Transform y anclajes, Image/máscaras, Text/TMP, Button y extras; eventos OnClick/EventTrigger, cambio de escena, HUD por código y pausa con timeScale. *(2021-22, 2022-23, 2023-24, 2024-25, 2025-26)*
- [10 · Organización de un proyecto](10-organizacion-proyecto.md) — Organizar un proyecto: dividir el trabajo por especialidad, fase y prioridad, ordenar carpetas y Assets, la Hierarchy con vacíos separadores y los componentes entre padre e hijos. *(2022-23)*
- [11 · Entorno 2D: sprites y sorting layers](11-entorno-2d.md) — Proyecto 2D en Unity: sprites, Sprite Renderer, importación, sprite sheets y Sprite Editor, Sorting Layers/Order in Layer, profundidad en Z y organización de la jerarquía. *(2022-23, 2023-24, 2024-25, 2025-26)*
- [12 · Tilemap](12-tilemap.md) — Tilemap en Unity: tileset, Grid, Tilemap y Tile Palette, colliders compuestos, creación de tiles y movimiento por casillas con Raycast. *(2022-23, 2023-24, 2025-26)*
- [13 · SpriteShape](13-spriteshape.md) — Sprite Shape en Unity: Profile (Fill, Angle Ranges, Corners), Controller/Renderer, Edit Spline, colliders y creación de sprites tileables; ejemplo de nivel de plataformas con PlayerRetroMovement. *(2021-22, 2022-23, 2023-24, 2025-26)*
- [14 · Game Design Document (GDD)](14-gdd.md) — Qué es el GDD, sus fases (hoja única, diez hojas, completo), formato APA, estructura por apartados, métricas y plantilla del proyecto 2D. *(2021-22, 2022-23, 2023-24, 2024-25)*
- [15 · Diseño de nivel](15-diseno-de-nivel.md) — Qué es un nivel y sus tipos, técnicas de diseño (guiar, curva de dificultad, estímulos), proceso con métricas y leyenda, y kit 2D de plataformas y trampas. *(2021-22, 2022-23, 2023-24, 2024-25)*
- [16 · Físicas 2D: Rigidbody y colisiones](16-fisicas-2d.md) — Motor de físicas 2D de Unity: layers y Layer Collision Matrix, Rigidbody 2D y sus propiedades, Body Type Dynamic/Kinematic/Static, movimiento con velocity, AddForce y AddTorque. *(2022-23, 2024-25)*
- [17 · Mecánicas: movimiento del jugador](17-movimiento-jugador.md) — Movimiento del player de plataformas 2D (aceleración, gravedad propia, salto mantenido y doble, suelo/pared con Physics2D) y mecánicas de entorno: plataformas, peligros e interactivos. *(2021-22, 2022-23, 2023-24, 2024-25, 2025-26)*
- [18 · IA de enemigo](18-ia-enemigo.md) — IA de enemigo como máquina de estados (Idle, Patrol, Chase, Attack) con enum y switch, sensores con raycast y OverlapCircleAll, y niveles de inteligencia. *(2022-23, 2024-25)*
- [19 · Animación (y ataque)](19-animacion.md) — Tipos de animación, ventanas Animation y Animator, parámetros, transiciones y Animation Events aplicados al ataque, disparo y sonidos del Player 2D. *(2021-22, 2022-23, 2024-25, 2025-26)*
- [20 · Proyectos de evaluación y prototipos (solo proyecto)](20-proyectos-evaluacion.md) — Proyectos de examen, recuperación y prototipo que combinan todas las unidades: plataformas 2D con PlayerStats central, trampas, coleccionables, tres niveles de IA, HUD/menús y un ejercicio 3D con puerta por monedas. *(2024-25, 2025-26)*

## Otros

- [Glosario](glosario.md): términos clave con enlace a su tema.
- [Progreso y fuentes](PROGRESS.md): estado de cada tema y de qué carpetas sale.
