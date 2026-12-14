# Guía rápida: crear un videojuego 2D en Unity

Pasos en el orden de un proyecto real, con enlaces a la sección que lo explica en detalle. Vuelve al [índice](README.md).

1. [Concepto y documento de diseño](#1-concepto-y-documento-de-diseño)
2. [Diseño de niveles](#2-diseño-de-niveles)
3. [Preparar Unity y el proyecto](#3-preparar-unity-y-el-proyecto)
4. [Construir objetos y entorno 2D](#4-construir-objetos-y-entorno-2d)
5. [Player: movimiento, input y cámara](#5-player-movimiento-input-y-cámara)
6. [Enemigos: construcción e IA](#6-enemigos-construcción-e-ia)
7. [Mecánicas: interactuables, vida y daño](#7-mecánicas-interactuables-vida-y-daño)
8. [Animaciones](#8-animaciones)
9. [UI, audio y flujo de juego](#9-ui-audio-y-flujo-de-juego)
10. [Pulido y build](#10-pulido-y-build)

## 1. Concepto y documento de diseño

### 1.1 Género y referencias
Elegir el género fija qué mecánicas, cámara y niveles se esperan; los juegos de referencia sirven de modelo.
→ [01 · Géneros de videojuegos](01-introduccion-videojuegos.md#géneros-de-videojuegos) · [14 · Referencias](14-gdd.md#referencias-2021-22)

### 1.2 Objetivo del juego
Qué tiene que conseguir el jugador y qué experiencia se busca transmitir.
→ [01 · Objetivo de un videojuego](01-introduccion-videojuegos.md#objetivo-de-un-videojuego) · [01 · Finalidad](01-introduccion-videojuegos.md#finalidad-de-un-videojuego)

### 1.3 Personaje y mecánicas principales
Definir quién es el player y qué verbos tiene (moverse, saltar, atacar…) antes de construir nada.
→ [07 · Player: ¿quién es?](07-elementos-videojuego.md#quién-es) · [14 · Personajes](14-gdd.md#personajes) · [14 · Mecánicas](14-gdd.md#mecánicas)

### 1.4 Métricas
Medidas del personaje y del mundo (velocidad, altura de salto, tamaño de casilla); condicionan el diseño de niveles.
→ [14 · Métricas](14-gdd.md#métricas-2024-25) · [04 · Métricas](04-game-feel.md#métricas) · [07 · Métricas y controles](07-elementos-videojuego.md#métricas-y-controles)

### 1.5 Game Design Document
Recoger todo lo anterior en un GDD que crece por fases: hoja única → diez hojas → completo.
→ [14 · Fases](14-gdd.md#fases-de-la-hoja-única-al-gdd-completo) · [14 · Estructura](14-gdd.md#estructura) · [14 · Plantilla del proyecto 2D](14-gdd.md#plantilla-de-resumen-de-gdd-del-proyecto-2d)

### 1.6 Planificar el trabajo
Dividir el proyecto por especialidad, fases y prioridad para tener primero lo imprescindible.
→ [10 · División de un proyecto](10-organizacion-proyecto.md#división-de-un-proyecto) · [10 · Por prioridad](10-organizacion-proyecto.md#por-prioridad)

## 2. Diseño de niveles

### 2.1 Objetivos del nivel
Guiar al jugador, subir la dificultad de forma progresiva y mantener estímulos.
→ [15 · Qué es un nivel](15-diseno-de-nivel.md#qué-es-un-nivel) · [15 · Guiar al jugador](15-diseno-de-nivel.md#guiar-al-jugador) · [15 · Curva de dificultad](15-diseno-de-nivel.md#curva-de-dificultad)

### 2.2 Diseñar el nivel sobre papel
Mapa del nivel con métricas y leyenda, antes de abrir Unity.
→ [15 · Cómo diseñar un nivel](15-diseno-de-nivel.md#cómo-diseñar-un-nivel) · [15 · Consejos](15-diseno-de-nivel.md#consejos-para-un-buen-diseño-de-nivel) · [15 · Práctica 2D](15-diseno-de-nivel.md#práctica-diseño-de-nivel-de-un-videojuego-2d)

### 2.3 Mundo, mecanismos y enemigos en el GDD
Documentar qué elementos aparecen en cada nivel (plataformas, trampas, enemigos).
→ [14 · Mundo y diseño de nivel](14-gdd.md#mundo-y-diseño-de-nivel) · [14 · Mecanismos](14-gdd.md#mecanismos) · [14 · Enemigos](14-gdd.md#enemigos)

## 3. Preparar Unity y el proyecto

### 3.1 Crear el proyecto 2D
Crear el proyecto con la plantilla 2D desde Unity Hub.
→ [02 · Creación y gestión de proyectos](02-introduccion-unity.md#creación-y-gestión-de-proyectos) · [11 · El proyecto 2D en Unity](11-entorno-2d.md#el-proyecto-2d-en-unity)

### 3.2 Conocer el editor
Paneles básicos (Project, Hierarchy, Scene, Inspector, Game, Console) y menús de configuración.
→ [02 · Interfaz y layout](02-introduccion-unity.md#interfaz-y-layout) · [02 · Menús importantes](02-introduccion-unity.md#menús-importantes)

### 3.3 Normas y carpetas
Fijar desde el principio nomenclatura y estructura de `Assets` para no perder archivos.
→ [10 · Organización de carpetas y archivos](10-organizacion-proyecto.md#organización-de-carpetas-y-archivos) · [10 · Carpeta Assets](10-organizacion-proyecto.md#organización-en-unity-carpeta-assets) · [02 · Organización de carpetas](02-introduccion-unity.md#organización-de-carpetas)

### 3.4 Escenas y Hierarchy
Una escena por pantalla o nivel; dentro, la Hierarchy ordenada con vacíos separadores.
→ [10 · Organización de la escena](10-organizacion-proyecto.md#organización-de-la-escena-hierarchy) · [11 · Organización de la escena](11-entorno-2d.md#organización-de-la-escena)

### 3.5 Prefabs
Todo objeto que se repite (enemigos, monedas, plataformas) se convierte en prefab para editarlo en un solo sitio.
→ [02 · Prefabs](02-introduccion-unity.md#prefabs) · [11 · Prefabs de sprites](11-entorno-2d.md#prefabs-de-sprites)

### 3.6 Scripts en C#
Estructura de un script y orden de los métodos de Unity; la base para toda la lógica posterior.
→ [05 · Crear y usar un script](05-programacion-basica.md#crear-y-usar-un-script) · [05 · Estructura de un script](05-programacion-basica.md#estructura-de-un-script) · [05 · Ciclo de frames](05-programacion-basica.md#ciclo-de-frames-métodos-de-unity) · [05 · Time.deltaTime](05-programacion-basica.md#frames-y-timedeltatime)

## 4. Construir objetos y entorno 2D

### 4.1 GameObjects y componentes
Cada objeto es un GameObject con componentes; un padre con hijos separa lógica y gráfico.
→ [03 · Qué es un componente](03-componentes-unity.md#qué-es-un-componente) · [02 · Construcción de objetos](02-introduccion-unity.md#construcción-de-objetos) · [10 · Organización de un GameObject](10-organizacion-proyecto.md#organización-de-un-gameobject)

### 4.2 Sprites
Importar las imágenes, ajustar Pixels Per Unit y cortar los sprite sheets.
→ [11 · Sprites y Sprite Renderer](11-entorno-2d.md#sprites-y-sprite-renderer) · [11 · Importar un sprite](11-entorno-2d.md#importar-un-sprite) · [11 · Sprite sheets y Sprite Editor](11-entorno-2d.md#sprite-sheets-y-sprite-editor)

### 4.3 Orden de dibujado
Sorting Layers y Order in Layer deciden qué se ve delante (fondo, nivel, personajes, primer plano).
→ [11 · Sorting Layers y Order in Layer](11-entorno-2d.md#sorting-layers-y-order-in-layer) · [11 · Profundidad](11-entorno-2d.md#profundidad)

### 4.4 Montar el nivel
Construir el escenario a partir del diseño: por casillas con Tilemap o con formas libres con Sprite Shape.
→ [12 · Tile Palette](12-tilemap.md#tile-palette) · [12 · Colliders en Tilemap](12-tilemap.md#colliders-en-tilemap) · [13 · Crear el Sprite Shape en la escena](13-spriteshape.md#crear-el-sprite-shape-en-la-escena) · [13 · Colliders en Sprite Shape](13-spriteshape.md#colliders-en-sprite-shape)

### 4.5 Fondo y parallax
Capas de fondo a distinta profundidad (eje Z) para dar sensación de profundidad.
→ [11 · Profundidad](11-entorno-2d.md#profundidad) · [07 · Tipos de cámara según su movimiento](07-elementos-videojuego.md#tipos-de-cámara-según-su-movimiento-2d-clásico) · [07 · Entorno 2D](07-elementos-videojuego.md#entorno-2d)

### 4.6 Físicas y colisiones 2D
Rigidbody 2D para lo que se mueve con físicas, Collider 2D para lo que choca; elegir el Body Type adecuado.
→ [16 · Rigidbody](16-fisicas-2d.md#rigidbody) · [16 · Tipos de Rigidbody](16-fisicas-2d.md#tipos-de-rigidbody-body-type) · [03 · Colliders](03-componentes-unity.md#colliders)

### 4.7 Tags y Layers
Tags para identificar objetos desde código; Layers y Layer Collision Matrix para decidir qué choca con qué.
→ [11 · Tags, Layers y Sorting Layers](11-entorno-2d.md#tags-layers-y-sorting-layers) · [16 · Layers](16-fisicas-2d.md#layers)

## 5. Player: movimiento, input y cámara

### 5.1 Construir el Player
Objeto padre con Rigidbody 2D, collider y scripts; el sprite como hijo.
→ [17 · Construcción del Player](17-movimiento-jugador.md#construcción-del-player) · [07 · Elementos visuales del personaje](07-elementos-videojuego.md#elementos-visuales-del-personaje)

### 5.2 Input
Leer teclas, botones y ejes con el Input Manager.
→ [06 · Inputs en Unity](06-inputs-getcomponent.md#inputs-en-unity) · [06 · Ejes](06-inputs-getcomponent.md#ejes-getaxis-y-getaxisraw) · [06 · Input Manager](06-inputs-getcomponent.md#input-manager) · [17 · Inputs](17-movimiento-jugador.md#inputs)

### 5.3 Acceder a componentes
Obtener el Rigidbody, el Animator u otros scripts desde código.
→ [06 · Acceso a componentes y scripts](06-inputs-getcomponent.md#acceso-a-componentes-y-scripts) · [06 · Formas de obtener la referencia](06-inputs-getcomponent.md#formas-de-obtener-la-referencia)

### 5.4 Movimiento
Mover calculando una velocidad para el Rigidbody, no moviendo el Transform; repartir el script en sistemas.
→ [16 · Movimiento con velocity](16-fisicas-2d.md#movimiento-con-rigidbody-velocity) · [17 · Un script dividido en sistemas](17-movimiento-jugador.md#un-script-dividido-en-sistemas) · [17 · Calcular una velocidad](17-movimiento-jugador.md#movimiento-calcular-una-velocidad-no-mover-el-transform) · [17 · Aceleración y deceleración](17-movimiento-jugador.md#eje-horizontal-aceleración-y-deceleración)

### 5.5 Salto y gravedad (ej. plataformas)
Gravedad propia, salto mantenido y doble salto.
→ [17 · Gravedad, salto y salto mantenido](17-movimiento-jugador.md#eje-vertical-gravedad-salto-y-salto-mantenido) · [17 · PlayerMovement.cs](17-movimiento-jugador.md#playermovementcs)

### 5.6 Detectar suelo y paredes
Comprobaciones con Physics2D (OverlapCircle, Raycast) filtradas por LayerMask.
→ [17 · Detección de colisiones con Physics2D](17-movimiento-jugador.md#detección-de-colisiones-con-physics2d)

### 5.7 Otros tipos de movimiento
Movimiento por casillas (vista cenital, puzles) o mecánicas extra como dash y salto en pared.
→ [12 · Movimiento por casillas](12-tilemap.md#ejemplo-práctico-movimiento-por-casillas-sobre-un-tilemap) · [17 · Dash y salto en pared](17-movimiento-jugador.md#mecánicas-extra-del-player-dash-y-salto-en-pared-2024-25)

### 5.8 Cámara
Cámara ortográfica que sigue al player, por script o con Cinemachine.
→ [07 · Tipos de cámara según su movimiento](07-elementos-videojuego.md#tipos-de-cámara-según-su-movimiento-2d-clásico) · [07 · Configuración del componente Camera](07-elementos-videojuego.md#configuración-del-componente-camera) · [15 · CamFollow.cs](15-diseno-de-nivel.md#camfollowcs) · [20 · CameraController.cs](20-proyectos-evaluacion.md#cameracontrollercs) · [17 · Objetos de la escena (Cinemachine)](17-movimiento-jugador.md#objetos-de-la-escena)

## 6. Enemigos: construcción e IA

### 6.1 Construir el enemigo
Mismo esquema que el player: padre con físicas y scripts separados en cerebro, cuerpo, ataque y datos.
→ [18 · Construcción del enemigo](18-ia-enemigo.md#construcción-del-enemigo)

### 6.2 Diseñar la IA como máquina de estados
Estados (Idle, Patrol, Chase, Attack) y transiciones entre ellos.
→ [18 · Estados](18-ia-enemigo.md#estados) · [18 · Transiciones](18-ia-enemigo.md#transiciones) · [20 · Tres niveles de inteligencia](20-proyectos-evaluacion.md#tres-niveles-de-inteligencia-de-enemigo)

### 6.3 Programar la IA
`enum` + `switch` con una función por estado; sensores con raycast para ver al player.
→ [18 · Implementación](18-ia-enemigo.md#implementación-enum-switch-y-funciones) · [18 · Raycast](18-ia-enemigo.md#interacción-y-detección-raycast) · [18 · AdvancedEnemyStateController.cs](18-ia-enemigo.md#advancedenemystatecontrollercs-el-cerebro) · [18 · AdvancedEnemyMovement.cs](18-ia-enemigo.md#advancedenemymovementcs-el-cuerpo)

### 6.4 Empezar simple
Primera versión solo con Idle y Patrol; luego se añade persecución y ataque.
→ [18 · BasicEnemyStateController.cs](18-ia-enemigo.md#basicenemystatecontrollercs-primera-ia-solo-con-idle-y-patrol-enemy_v2) · [20 · Enemigos](20-proyectos-evaluacion.md#enemigos)

## 7. Mecánicas: interactuables, vida y daño

### 7.1 Colisiones y triggers
`OnCollision…` / `OnTrigger…` son la base de casi todas las interacciones.
→ [03 · Mensajes de colisión y trigger](03-componentes-unity.md#mensajes-de-colisión-y-trigger) · [17 · Depuración de colisiones](17-movimiento-jugador.md#depuración-de-colisiones-collision2ddebugger--trigger2ddebugger)

### 7.2 Repartir responsabilidades
Un script central de estado del player (vida, monedas) y los objetos que interactúan con él.
→ [20 · Reparto de responsabilidades](20-proyectos-evaluacion.md#reparto-de-responsabilidades) · [20 · El patrón de los objetos interactuables](20-proyectos-evaluacion.md#el-patrón-de-los-objetos-interactuables)

### 7.3 Vida y daño
Vidas, daño, invencibilidad temporal y muerte.
→ [17 · PlayerStats.cs](17-movimiento-jugador.md#playerstatscs) · [20 · PlayerStats.cs](20-proyectos-evaluacion.md#playerstatscs) · [20 · Zonas de daño](20-proyectos-evaluacion.md#damagezonecs-damagecollisioncs-y-progressivedamagetriggercs)

### 7.4 Recolectables, curas y checkpoints
Objetos con trigger que avisan al player y se destruyen o guardan el punto de reaparición.
→ [15 · Collectable.cs](15-diseno-de-nivel.md#collectablecs) · [20 · Coin, ApplyHeal y Checkpoint](20-proyectos-evaluacion.md#coincs-applyhealcs-y-checkpointcs)

### 7.5 Plataformas
Móviles, que caen, que se hunden; el player se emparenta para moverse con ellas.
→ [17 · Plataformas](17-movimiento-jugador.md#plataformas) · [20 · MovingPlatformSystem.cs](20-proyectos-evaluacion.md#movingplatformsystemcs-y-setparentplatformcs) · [15 · FallingPlatform.cs](15-diseno-de-nivel.md#fallingplatformcs)

### 7.6 Trampas y peligros
Pinchos, piedras que aplastan, bolas de lava: comportamientos con temporizador.
→ [17 · Peligros](17-movimiento-jugador.md#peligros-hazards) · [20 · Comportamientos con temporizador](20-proyectos-evaluacion.md#comportamientos-con-temporizador-y-estados-booleanos) · [15 · SpikeSystem.cs](15-diseno-de-nivel.md#spikesystemcs)

### 7.7 Elementos interactivos
Interruptores, puertas y otros objetos que responden al player.
→ [17 · Elementos interactivos](17-movimiento-jugador.md#elementos-interactivos) · [20 · Coin y Door (3D)](20-proyectos-evaluacion.md#coinbehaviourcs-y-doorbehaviourcs)

### 7.8 Ataque y disparo
Ataque cuerpo a cuerpo con hitboxes y proyectiles.
→ [19 · PlayerAttack.cs](19-animacion.md#playerattackcs) · [19 · BulletBase.cs](19-animacion.md#bulletbasecs) · [19 · Daño con hitboxes](19-animacion.md#daño-con-hitboxes-playerdamagecs-enemydamagecs-enemystatscs-playerstatscs)

## 8. Animaciones

### 8.1 Clips de animación
Crear los clips a partir de los sprites cortados en la ventana Animation.
→ [19 · Tipos de animación](19-animacion.md#tipos-de-animación) · [19 · Ventana Animation](19-animacion.md#ventana-animation-clips-propiedades-y-eventos)

### 8.2 Animator Controller
Estados, transiciones y parámetros que conectan las animaciones con el juego.
→ [19 · Animator](19-animacion.md#animator-componente-y-ventana) · [19 · Parámetros](19-animacion.md#parámetros) · [19 · Transiciones](19-animacion.md#transiciones) · [19 · PlayerAnimatorController](19-animacion.md#animator-controller-playeranimatorcontroller)

### 8.3 Controlar la animación desde código
Un script que lee el estado del player y actualiza los parámetros del Animator.
→ [19 · PlayerAnimation.cs](19-animacion.md#playeranimationcs)

### 8.4 Animation Events
Llamar a funciones en un frame concreto: golpe del ataque, disparo, sonido de pasos.
→ [19 · Flujo del ataque](19-animacion.md#cómo-funciona-flujo-del-ataque) · [18 · Ataque y animaciones del enemigo](18-ia-enemigo.md#advancedenemyattackcs-advancedenemyanimationscs-y-el-animation-event)

## 9. UI, audio y flujo de juego

### 9.1 Diseñar la interfaz
Decidir qué información se muestra y cómo (diegética o no, color, fuentes, iconos) antes de montarla.
→ [08 · Interfaces en videojuegos](08-diseno-interfaces.md#interfaces-en-videojuegos) · [08 · UX y UI](08-diseno-interfaces.md#diseño-de-interfaz-ux-y-ui) · [08 · Diseño gráfico](08-diseno-interfaces.md#diseño-gráfico)

### 9.2 Canvas y elementos
Canvas con escalado, anclajes y elementos (Image, TextMeshPro, Button).
→ [09 · Canvas](09-interfaz-unity.md#canvas) · [09 · Rect Transform y anclajes](09-interfaz-unity.md#rect-transform-y-anclajes) · [09 · Text](09-interfaz-unity.md#text-legacy-y-textmeshpro) · [09 · Button](09-interfaz-unity.md#button)

### 9.3 Menús y cambio de escena
Botones con OnClick que cargan escenas con `SceneManager`.
→ [09 · Eventos de la interfaz](09-interfaz-unity.md#programación-eventos-de-la-interfaz) · [09 · Scene Management](09-interfaz-unity.md#scene-management) · [09 · SceneController.cs](09-interfaz-unity.md#scenecontrollercs)

### 9.4 HUD
Vida, monedas o barras actualizadas desde código.
→ [09 · Acceso a la interfaz desde código](09-interfaz-unity.md#acceso-a-la-interfaz-desde-código) · [09 · UIGameplayController.cs](09-interfaz-unity.md#uigameplaycontrollercs) · [20 · UIPlayer.cs](20-proyectos-evaluacion.md#uiplayercs)

### 9.5 Pausa y Game Over
Pausar con `Time.timeScale` y pasar a la pantalla de fin al perder.
→ [09 · Pausar el juego](09-interfaz-unity.md#pausar-el-juego) · [09 · UIGameOverController.cs](09-interfaz-unity.md#uigameovercontrollercs)

### 9.6 Flujo de escenas
Menú → juego → Game Over, y vuelta al menú o reintento.
→ [20 · Flujo de escenas](20-proyectos-evaluacion.md#flujo-de-escenas) · [09 · Cómo funciona](09-interfaz-unity.md#cómo-funciona)

### 9.7 Audio
Audio Source para música y efectos; los sonidos ligados a animaciones se lanzan con Animation Events.
→ [03 · Audio Source](03-componentes-unity.md#audio-source) · [19 · PlayerEffects.cs](19-animacion.md#playereffectscs)

## 10. Pulido y build

### 10.1 Game Feel
Respuesta inmediata del control y "juice" para que el juego se sienta bien.
→ [04 · Qué es el Game Feel](04-game-feel.md#qué-es-el-game-feel) · [04 · Los tres bloques](04-game-feel.md#los-tres-bloques-control-a-tiempo-real-espacio-simulado-y-pulido)

### 10.2 Partículas y efectos
Partículas y postprocesado para impactos, polvo o ambiente.
→ [03 · Particle System](03-componentes-unity.md#particle-system) · [03 · Efectos y postprocesado](03-componentes-unity.md#efectos-y-postprocesado)

### 10.3 Iluminación 2D
Light 2D para ambientar escenas.
→ [07 · Luces 2D](07-elementos-videojuego.md#luces-2d-componente-light-2d)

### 10.4 Pruebas y ajuste
Probar el juego con otras personas y ajustar métricas y dificultad. _(no cubierto en el temario)_

### 10.5 Build
Añadir las escenas en orden en Build Settings, elegir plataforma y exportar.
→ [02 · Menús importantes (Build Settings)](02-introduccion-unity.md#menús-importantes) · [09 · Scene Management](09-interfaz-unity.md#scene-management)
