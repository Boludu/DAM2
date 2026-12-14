# 10 · Organización de un proyecto

> **Fuentes:** presentación `U04_Organización de un proyecto/2022-23_U4_Organización de un Proyecto.pptx` · proyecto `U04_Organización de un proyecto/2022-23_U4_Organización` (solo arte, prefabs y escenas, sin scripts) · Unity 2021.3.21f1
> **Versiones:** solo existe el curso 2022-23
> **Anterior:** [09 · Interfaz en Unity: Canvas y programación de UI](09-interfaz-unity.md) · **Siguiente:** [11 · Entorno 2D: sprites y sorting layers](11-entorno-2d.md)

## Objetivos
- Dividir un proyecto de videojuego por especialidad, por fase de producción y por prioridad.
- Conocer las cuatro fases de producción y qué se hace en cada una.
- Organizar las carpetas del proyecto y la carpeta `Assets` de Unity.
- Organizar la Hierarchy de una escena con GameObjects vacíos como separadores.
- Decidir qué componentes van en el objeto padre y cuáles en los hijos.

## Teoría

### Planteamiento inicial
Organizar un proyecto no es tan sencillo como parece: hay que tener muchas cosas en mente y prever situaciones o problemas. Algunos aspectos a tener en cuenta:
- La división de departamentos y la organización de las tareas.
- La organización de las carpetas y la clasificación de cada archivo.
- Definir un *workflow* para agilizar la producción.
- Definir una nomenclatura para cada archivo, carpeta, escena…
- Crear diagramas, documentos o guías para mantener la organización durante la producción.
- Dividir tareas y definir plazos de entrega para aplicarlos a un calendario.

### División de un proyecto
El proyecto se debe fragmentar y repartir en todo momento. Separar el trabajo ayuda a organizar el tiempo y la carga de trabajo, y conviene crear siempre **pequeños objetivos**. El trabajo se divide de tres formas:
1. Por especialidad.
2. Por orden de producción.
3. Por prioridad o necesidad.

#### Por especialidad
El trabajo se reparte entre departamentos especializados:

| Departamento | Responsabilidad |
| --- | --- |
| Guion | Crea y revisa la historia y la adapta al proyecto. |
| Arte 2D | Sprites, diseños, concept art, storyboard, animática, texturas, animaciones… |
| Arte 3D | Modelos 3D, rigging, animaciones, texturas, renders, cinemáticas… |
| Programación | Todo tipo de sistemas: gameplay, UI, shaders, IA… |
| VFX | Mezcla de artista técnico y programador: efectos especiales, partículas… |
| Arte técnico | Integra correctamente todo el trabajo en un mismo proyecto. |
| Sonido | Banda sonora y efectos de sonido. |
| Diseño de juego | Diseña los aspectos más importantes del videojuego y se asegura de que el resto funcione. |

![Workflow y organigramas por especialidad](img/10/division-especialidad.png)

La diapositiva muestra un *workflow* básico en el que **Diseño de juego** ocupa el centro y se conecta con Guion, Arte, Programación, Arte técnico, VFX y Audio. Arte y Programación desembocan en Arte técnico y VFX, que integran el trabajo. También muestra dos organigramas de estudio: un *Project Director/Producer* por encima de los responsables técnico, de diseño y de arte (cada uno con *senior/lead*, miembros y *juniors*) y equipos de apoyo (QA, middleware, audio, *outsource*); y otro con *Executive Producer* → *Producer* → *Lead Designer*, *Lead Artist*, *Lead Programmer* y *QA Lead*, cada uno con sus perfiles (game/level designer, concept/environment/character artist, engine/AI/shader programmer, technical artist…).

#### Por orden de producción
Los proyectos suelen tener cuatro fases:

```mermaid
flowchart LR
    A[Planificación] --> B[Preproducción] --> C[Producción] --> D[Posproducción]
```

| Fase | Tareas |
| --- | --- |
| **Planificación** | Primera idea o concepto, mecánicas importantes y gameplay deseado. Búsqueda de referencias, tipo de proyecto, estilo y características. Definir historia, personajes y entornos. Tener en cuenta los aspectos técnicos para alcanzar el objetivo. Definir plataforma de distribución. Definir la organización del proyecto y del trabajo, plazos y prioridades. Calcular el coste total. |
| **Preproducción** | Crear el Game Design Document (en constante actualización). Guion definitivo, storyboard, animática, concept art, estudios de color… Diseño de personajes, escenarios, props, interfaz… Diseño de niveles y gameplay. Diseño de sistemas y primeros prototipos. |
| **Producción** | Actualizar el GDD. Sistema definitivo, optimización y prototipos finales. Modelos 3D, texturas y materiales, sprites, animaciones… Integración de todos los elementos. Niveles y videojuego casi definitivo. |
| **Posproducción** | Actualizar el GDD. Iluminación, VFX, SFX, banda sonora, postprocesado… Test de calidad, corrección de errores y últimas optimizaciones. Exportar el videojuego definitivo y distribuirlo. |

![Esquemas de fases de producción](img/10/fases-produccion.png)

Los esquemas de la diapositiva presentan el mismo proceso de otras formas: un ciclo (*Story/Idea → Conceptual Analysis → Game Planning → Team Building → Concept Design → Development → Testing → Pre-Production (Alpha/Beta) → Main Production → Sales & Marketing*), un esquema en tres bloques (*Pre-Production*, *Production* con el bucle *Design → Development → Test*, y *Post-Production* con *Testing → Deployment → Marketing*) y otro con *Planning, Pre-production, Production, Testing, Pre-launch, Launch* y *Post-production* (parches, balanceo y contenido nuevo tras el lanzamiento).

#### Por prioridad
Es una guía basada en criterios bastante lógicos:
- **Necesidad**: lo necesario para avanzar (concepts, historia, modelos 3D, diseño de mecánicas y gameplay, diseño del sistema, organización…).
- **Dificultad o importancia**: priorizar lo más difícil antes que lo fácil (personaje principal, inteligencia artificial, escenarios…).
- **Carga de trabajo**: hacer primero los objetivos con más carga. Suele coincidir con los dos puntos anteriores.

### Organización de carpetas y archivos
Pautas generales:
- Definir bien cada carpeta y tener en cuenta su función.
- Nombrar cada archivo y colocarlo donde corresponde.
- Eliminar todo lo que sea totalmente innecesario.
- Revisar y actualizar constantemente la organización y los objetivos.
- Ser consciente del progreso y de los objetivos diarios.
- Guardar siempre una copia.

Se distinguen dos niveles:
- **Carpeta principal del proyecto**: todos los archivos del proyecto, cada uno en su carpeta.
- **Carpeta de Unity**: solo los assets que se utilicen.

![Ejemplos de árboles de carpetas](img/10/organizacion-carpetas.png)

Los ejemplos de la diapositiva separan la carpeta del videojuego en tres ramas: **Unity** (el proyecto), **Documentos** (Producción, GDD, Planificación, Referencias…) y **Assets / Project Assets** (modelados, sonido, sprites, texturas). Otro ejemplo organiza *Arte* (fondos, personajes y referencias, cada uno subdividido por escenario o personaje) y *Documentación* (GDD definitivo e información; producción con diagrama UML, horario, qué hacer, historia, referencias, versiones anteriores…).

### Organización en Unity: carpeta `Assets`
Al crear un proyecto, Unity genera su carpeta; la ventana **Project** da acceso directo a ella, en especial a `Assets`, donde va todo el material del proyecto. En `Assets` se aplica la misma organización vista arriba.

![Carpeta Assets organizada](img/10/carpetas-unity.png)

En el ejemplo de la diapositiva (el proyecto *3D Game Kit* de Unity, con la protagonista Ellen):
- `Assets/Art` → `Animations` (AnimationClips, Animators, AvatarMasks, Timeline), `Materials`, `Models`, `Shaders`, `Sprites`, `Textures`. Dentro de `Materials` y `Models` se repite la división por tipo: Characters (y dentro, un subcarpeta por personaje: Chomper, Ellen, Grenadier, Gunner, Spitter), Creatures, Dropship, Effects, Environment, Interactables, Skybox, Weapons…
- `Assets/Audio` (Ellen, Enemies, Environment, Interactables, Mixers, Music, UI), `Documentation`, `Gizmos`, `Localization`, `Packages`, `Prefabs`, `Scenes`, `Scripts`, `Settings`.
- `Assets/Scripts` → `Editor`, `Effects`, `Game`, `Scripts`; `Scripts/Game` → Audio, Camera, Core, DamageSystem, Enemies, Graphics, Helpers, Localization, Player, Timeline, UI, Utility, Weapon; y `Scripts/Game/Player` contiene `Checkpoint`, `CheckpointGroup`, `PlayerController`, `PlayerInput`, `RespawnPlayer`.
- `Assets/Prefabs/Characters/Ellen` agrupa los prefabs del personaje: `Ellen`, `EllenFollow`, `EllenRoot`.

### Organización de la escena (Hierarchy)
Organizar una escena es organizar la **Hierarchy**. Como no se pueden crear carpetas, se usan **GameObjects vacíos** para separar cada grupo de elementos. Hay que diferenciar el papel técnico de cada objeto:

| Grupo | Contenido |
| --- | --- |
| Managers / Systems / Controllers | Controlan aspectos generales del juego. |
| UI | Elementos de la interfaz. |
| Camera | Cámara principal, configuraciones, controladores de cinemáticas, puntos de enfoque… |
| Player | Todo lo que corresponde al personaje controlado por el jugador. |
| Enemies | Enemigos del nivel o escena. |
| Interactable | Elementos interactuables o que no permanecen estáticos. |
| Terrain / entorno | Elementos estáticos del nivel. |
| Luces | Sistema de luces de la escena. |

![Hierarchy de Level1 del 3D Game Kit](img/10/jerarquia-escena.png)

La escena `Level1` del ejemplo usa objetos vacíos con nombres como `----- System -----`, `----- UI -----`, `----- PlayerAssets -----`, `----- Gameplay -----`, `----- LevelAssets -----`, `----- Lighting -----` y `----- SpawnedPrefabs -----` como separadores visuales:
- **System**: SceneController, TransitionStart, TransitionDestination, Level01PostProcessVolumes, Level01Music, Level01Audio, Level01ReverbZones, GlobalShaderSettings.
- **UI**: ScreenFader, MenuCanvases, HealthCanvas, Level01InformationZones.
- **PlayerAssets**: CameraRig, Ellen.
- **Gameplay**: Enemies, Level01Gameplay, Destructibles, DeathVolume, Level01Sequences.
- **LevelAssets**: Skybox, Environment, Effects, Water.
- **Lighting**: Lights, ShadowBlockers, LightProbes, ReflectionProbes.

Dentro de cada grupo se sigue agrupando: `Level01Music` contiene SoundTrack-1, -2, -2.5 y -3; `Environment` contiene Terrain, Rocks, Structures, Dropship, Vegetation, SetDressing, Background, DistantTerrain e InvisibleWalls; y `Ellen` contiene HeadTarget, TrailEffect, Staff, RespawnParticles, Ellen_Body, Ellen_Skeleton, AudioSources, PistolRoot y Ellen_Shield, con separadores `---------` también dentro del personaje.

### Organización de un GameObject
Cuando un GameObject tiene hijos y varios componentes, hay que decidir qué componentes predominan para facilitar el acceso y mantener la limpieza:

| Prioridad | Dónde | Componentes |
| --- | --- | --- |
| Alta | En el **padre** | Scripts principales, Rigidbody (aplica físicas), collider principal |
| Baja | En los **hijos** | Mesh Renderer o Sprite Renderer, Audio, Animator, partículas |

![Inspector de Level01Music, Ellen y sus hijos](img/10/gameobject-componentes.png)

En el ejemplo:
- **Ellen** (padre, layer Player): Animator, Character Controller (Slope Limit 45, Radius 0.4, Height 1.6), `Damageable`, `PlayerInput`, `PlayerController` (Max Forward Speed 8, Gravity 20, Jump Speed 10, Turn Speed 400–1200, Idle Timeout 5) y `TargetDistributor` (Arcs Count 12).
- **Ellen_Body** (hijo): Skinned Mesh Renderer y el script `EllenSpawn` con los materiales de reaparición.
- **EmoteJump** (hijo): `RandomAudioPlayer` y Audio Source: el sonido va en un hijo, no en el padre.
- **Level01Music** (padre): script `SoundTrack` con la lista de Audio Sources; cada hijo `SoundTrack-N` lleva su Audio Source, un Sphere Collider (Is Trigger) y `SoundTrackVolume`.

> [!NOTE] Ampliación
> En este ejemplo el Animator de Ellen está en el padre, aunque la regla general lo sitúa en los hijos: es una guía, no una norma estricta. Además, componentes como el Character Controller deben estar en el mismo objeto que el script que los usa con `GetComponent`.

## Ejemplo práctico: proyecto organizado (3D Game Kit)

El proyecto del tema no tiene scripts propios: es una copia reducida del *3D Game Kit* de Unity que conserva solo `Assets/Art`, `Assets/Prefabs` y `Assets/Scenes`, para ver una estructura de carpetas real. Sirve como referencia para explorar desde la ventana Project.

> [!NOTE] Ampliación
> Al no haber scripts, los nombres de scripts y los valores de campos que aparecen abajo salen de las capturas de la presentación y de los campos serializados de los prefabs; no hay código que comprobar. La identificación de `DollyTrack` y `DollyCart` con Cinemachine es una suposición a partir de los nombres de los campos.

### Estructura de carpetas
- `Assets/Art`: Animations (AnimationClips, Animators, AvatarMasks, Timeline), Materials, Models, Shaders, Sprites y Textures, cada una subdividida por tipo (Characters, Creatures, Dropship, Effects, Environment, Interactables, Skybox, Weapons…).
- `Assets/Prefabs`: Audio, Characters (EelDogs, Ellen, Enemies), Environment (Clouds, Dropship, Rock, Skybox, Stonework, Structures, Vegetation…, Water), Interactables (Acid, Crystal, DeathVolume, DestructibleBox, puertas, HealthCrate, InfoZone, Key, MovingPlatform, PressurePad, Switch, WeaponPedestal…), LevelPrefabs, SceneControl, Tools, UIPrefabs, Utilities, VFX y Weapons.
- `Assets/Scenes`: `SampleScene` (solo Main Camera y Directional Light) y `Testing 1`.

### Objetos de la escena `Testing 1`
- **Main Camera** (tag MainCamera) y **Directional Light**.
- Prefabs de entorno colocados sin agrupar: Pillar, Wall1x/Wall0x, Platform4x4, CliffEdge01, CliffBig03, RockLedge, RockFloating, RockSwamp, Monument01, AlienStatue01, Bridge, StairsWide1x1, FloorCircular01, GateWayHugeDoor, Dropship, Clouds, Water, DistantTerrain.

> [!NOTE] Ampliación
> La escena `Testing 1` coloca todos los prefabs sueltos en la raíz de la Hierarchy. Es un buen punto de partida para practicar lo visto: crear vacíos como `----- LevelAssets -----` o `Environment` y agrupar en ellos las rocas, estructuras y terreno.

### Prefabs de ejemplo
- **Ellen** (`Prefabs/Characters/Ellen`, layer 9): Animator, CharacterController y los scripts de daño, input, control (maxForwardSpeed = 8, gravity = 20, jumpSpeed = 10) y distribución de objetivos en el padre; malla, partículas, arma (Staff) y fuentes de audio en hijos.
- **Level01Music** (`Prefabs/Audio`): script de banda sonora en el padre (volumeRampSpeed = 4, playOnStart) y cuatro hijos SoundTrack con AudioSource y, tres de ellos, SphereCollider (trigger) para cambiar la música por zonas.
- **EelDogs** (`Prefabs/Characters/EelDogs`): un DollyTrack (camino con waypoints en bucle; por los nombres de campo, probablemente de Cinemachine) y dos DollyCart que lo recorren con la criatura animada como hijo.

> [!NOTE] Ampliación
> Los scripts de estos prefabs no están en el proyecto (se eliminó `Assets/Scripts`), por eso aparecen como referencias sin resolver. Sus nombres se conocen por las capturas de la presentación.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Workflow | Flujo de trabajo definido entre departamentos para agilizar la producción. |
| División por especialidad | Reparto del trabajo entre departamentos (guion, arte, programación, VFX, sonido, diseño…). |
| Fases de producción | Planificación, preproducción, producción y posproducción. |
| GDD | Game Design Document; se crea en preproducción y se actualiza durante todo el proyecto. |
| División por prioridad | Ordenar tareas por necesidad, dificultad/importancia y carga de trabajo. |
| Nomenclatura | Convención de nombres para archivos, carpetas y escenas. |
| Carpeta `Assets` | Carpeta del proyecto Unity, accesible desde la ventana Project, donde va todo el material. |
| GameObject vacío separador | Objeto sin componentes usado como "carpeta" o separador en la Hierarchy. |
| Componentes de prioridad alta | Scripts principales, Rigidbody y collider principal: van en el padre. |
| Componentes de prioridad baja | Renderers, audio, Animator y partículas: van en los hijos. |
