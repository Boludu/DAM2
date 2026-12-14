# 07 · Elementos de un videojuego: player, cámara, iluminación y entorno

> **Fuentes:** presentaciones `U03_Elementos de un videojuego/2025-26_Unidad 3 - Integración_ ElementosVideojuego I.pptx` y `… II.pptx` · `U04_Entorno/2024-25_Unidad 4 - Integración_ ElementosVideojuego.pptx` · `U05_Elementos de un videojuego/2023-24_U5_ElementosVideojuego.pptx`, `2022-23_U5_ElementosVideojuego.pptx`, `2022-23_U5_Player.pptx`, `2022-23_U5_Camara&Iluminación.pptx`, `2021-22_Unidad 5_Partes de un Videojuego.pdf` · proyectos `U04_Entorno/2024-25_U4_Entorno` (Unity 2022.3.47f1), `U05_Elementos de un videojuego/2022-23_U5_ElementosVideojuego` (2021.3.10f1), `U05_Elementos de un videojuego/2021-22_U5_elementos/` (`U5_Camera`, `U5_2DLights`, `U5_3DLights`, `U5_PartesVideojuego`; 2020.3)
> **Versiones:** base teoría 2025-26 (la más completa: tipos de luz 3D y 2D explicados, lightmap y light baking) · base proyecto 2024-25 (versión más reciente de la escena 3D, con más luces) · 2023-24 y 2024-25: misma presentación (idénticas) · añadido de 2022-23: aspectos a cuidar en la cámara en tercera persona · añadido de 2021-22: organización de la Hierarchy, prioridad de componentes, LOD y proyecto de luces 2D
> **Anterior:** [06 · Programación II: Inputs y GetComponent](06-inputs-getcomponent.md) · **Siguiente:** [08 · Diseño de interfaces (UI/UX)](08-diseno-interfaces.md)

> [!NOTE]
> Este tema es de diseño e integración: **ningún proyecto contiene scripts propios del curso**. Los proyectos son escenas montadas en el editor (cámara, luces, entorno 3D y 2D). El proyecto `U5_PartesVideojuego` (2021-22) es el *2D Game Kit* de Unity (paquete de ejemplo de terceros): se usa como referencia de escena completa y sus scripts no se documentan.

## Objetivos
- Identificar los cuatro elementos de un videojuego: player, cámara, entorno e iluminación.
- Diseñar un personaje: rasgos de personalidad, silueta, elementos visuales, métricas y controles.
- Conocer los tipos de cámara y configurar la Camera de Unity (perspectiva u ortográfica).
- Distinguir los elementos con los que se construye un entorno 3D y uno 2D.
- Usar la iluminación para crear ambiente y guiar al jugador, y conocer los tipos de luz 3D y 2D de Unity.

## Teoría

### Elementos de un videojuego
Un videojuego se construye a partir de varios elementos que trabajan de manera conjunta para ofrecer una experiencia coherente y atractiva:

- **Player** (entidad jugable).
- **Cámara**.
- **Entorno**.
- **Iluminación**.

### Player (personaje jugable)

#### ¿Quién es?
Un personaje sólido se puede definir con **tres aspectos**, que se reflejarán en su apariencia, animación y comportamiento. El objetivo es transmitir personalidad de forma inmediata.

| Personaje | Tres rasgos |
| --- | --- |
| Mario | Valiente, saltarín, feliz |
| Sonic | Veloz, guay, inquieto |
| Kratos | Brutal, agresivo, egoísta |

La **silueta** es uno de los recursos más poderosos del diseño de personajes porque:
- Permite identificar al personaje incluso sin detalles internos.
- Comunica rasgos distintivos (fuerza, velocidad, torpeza, elegancia…) y refleja la personalidad.
- Diferencia a aliados, enemigos y NPCs.
- Ayuda al personaje a destacar visualmente del entorno.

Una buena silueta evita confusiones y mejora la lectura del gameplay.

#### Tipos de personalidad
| Tipo | Características |
| --- | --- |
| Humorístico | Su comportamiento genera situaciones divertidas o entrañables. Diseño adorable, exagerado o expresivo. Divertido no implica necesariamente chistes o burlas constantes. |
| Heroico | Realiza acciones extraordinarias o moralmente positivas; destaca en algo (fuerza, inteligencia, valentía…). Puede tener cualquier forma. No es perfecto: el jugador debe poder identificarse con él. |
| "Tipo duro" | Actúa con intensidad y determinación. Serio, reservado y confiado; rara vez se altera. No es amable. Apariencia intimidante, cercana al arquetipo del villano. |

#### Sin personaje y personajes secundarios
En algunos juegos el jugador no controla un personaje visible (el jugador es el protagonista). La referencia puede venir de:
- Un personaje guía.
- La estructura narrativa (la historia guía al jugador).
- El propio mundo, que actúa como "protagonista".

Los **personajes secundarios** acompañan o apoyan al jugador; pueden ser simples acompañantes o personajes jugables. Aspectos a tener en cuenta:
- Elegir cuándo y por qué aparece el segundo personaje.
- Evitar que su inteligencia artificial resulte molesta.
- Deben aportar algo funcional al gameplay (habilidades, narrativa, apoyo).
- Cuidar el nivel de detalle tanto como con el protagonista.
- Crear relaciones coherentes entre principal y secundario: que se complementen y contrasten.

#### Métricas y controles
Los personajes se definen mediante **parámetros jugables**, que deben equilibrarse para evitar personajes demasiado fuertes o demasiado débiles: velocidad de movimiento, velocidad de ataque, capacidad de salto, salud, rango de ataque, resistencias o armaduras, ventajas y desventajas.

Una vez definidas, las métricas se traducen a **controles intuitivos**. La distribución ideal evita la frustración y mantiene la fluidez del gameplay combinando dos factores:
- **Ergonomía:** qué botón es más cómodo según la frecuencia o importancia de la acción.
- **Diseño:** qué acciones deben tener prioridad para el jugador.

#### Elementos visuales del personaje
| Elemento | Qué comunica |
| --- | --- |
| Movimiento y animaciones | Reacciones automáticas ante el entorno (agacharse, apartarse, equilibrarse) o con objetos cercanos; respuestas contextuales (frío, cansancio, heridas, sorpresa); expresiones que revelan personalidad, salud o emociones. |
| Aspecto | El diseño varía para comunicar estados: daño, suciedad, energía, poder, mejoras temporales. Efectos como sangre, chispas, aceite, polvo, sudor o humo refuerzan el estado. |
| Inventario | Puede formar parte de la identidad del personaje (mochilas, cinturones, herramientas, armas visibles). Las mejoras deben tener una representación visual clara. |
| Armas y equipo | Reflejan su potencia o nivel: cambios visibles al mejorarlas, nuevas animaciones para cada tipo de arma, efectos que indiquen rareza, poder o desgaste. |
| Personalización | Aumenta la inmersión y la empatía: el jugador siente el personaje como suyo. Opciones habituales: nombre del personaje o vehículo, apariencia física y ropa, armadura o equipamiento, vehículos o monturas, hogar o base, armas y herramientas. |

### Cámara

#### La cámara en los videojuegos
La cámara determina la forma en que el jugador experimenta el mundo:
- Influye en el diseño de juego.
- Determina la disposición de los controles.
- Los elementos artísticos deben adecuarse a ella.
- Puede haber varias cámaras y diferentes puntos de vista en un mismo juego.

#### Tipos de cámara según el punto de vista
| Tipo | Uso típico | Ventajas | Inconvenientes |
| --- | --- | --- | --- |
| Primera persona | Shooters y experiencias inmersivas; añade efectos visuales | Más precisión al apuntar, máxima inmersión, se aprecian los detalles del entorno | Difícil calcular saltos y distancias; no se ve al personaje; el jugador no siempre mira donde quiere el diseñador; cinetosis (mareos) |
| Tercera persona | Juegos narrativos o de exploración, donde predominan historia, mundo y personajes | Mejor visión del entorno y de la acción, se ve al personaje y su animación, mejor control del movimiento, reduce la cinetosis | Algo menos de inmersión; requiere diseñar el control de una cámara libre |
| Isométrica | Simulación, construcción, juegos tácticos ("modo Dios"); tiene efecto scroll | Visión panorámica del entorno y sus elementos; sensación de 3D sin perspectiva real | Las alturas (elevación del terreno) son difíciles de interpretar; los detalles pierden importancia |
| Cenital | Cámara muy arcade | — | Limitaciones de profundidad y para mirar al personaje o al mundo; a veces se fuerza la perspectiva |

En la cámara en tercera persona hay que cuidar (curso 2022-23): **colisión, controles, volteo de la cámara, obstrucción y posición**. La perspectiva forzada en la cámara cenital consiste en mostrar algunos elementos en vista lateral y el resto en vista cenital (curso 2022-23).

#### Tipos de cámara según su movimiento (2D clásico)
| Tipo | Descripción |
| --- | --- |
| Estática | No cambia su posición, distancia focal ni campo de visión. Se usa para generar tensión o una composición cinematográfica. |
| Con scroll | Añade movimiento a la cámara estática y sigue al jugador. Permite esconder cosas fuera de la vista. |
| Parallax scrolling | El mundo se mueve con ella; permite crear niveles más extensos. El **scroll forzado** obliga al jugador a seguir la cámara. |
| Modo 7 | Simula 3D convirtiendo planos bidimensionales en un plano tridimensional. |
| Multiplano / "2.5D" | Genera profundidad aprovechando el eje Z con capas múltiples. Evolución del parallax scrolling. La cámara multiplano pura no incluye elementos 3D; el 2.5D sí puede usarlos. |

#### Consejos de cámara
- Usar transiciones suaves entre diferentes planos de cámara, y combinar diferentes cámaras.
- Aplicar zoom para centrar la vista o enfatizar algo.
- Suavizar el movimiento de seguimiento: si sigue al jugador, que su movimiento fluya y se perciba "independiente".
- Adaptarla al movimiento del jugador y a las colisiones.
- Disimular o evitar que atraviese objetos.

#### La cámara en Unity: ¿perspectiva u ortográfica?
- **Ortográfica:** proyecta los objetos sobre un plano de manera perpendicular a ese plano (ortogonal). Los objetos no cambian de tamaño con la distancia.
- **Perspectiva:** la proyección se realiza sobre un plano a partir de un punto (la cámara), como el ojo humano.

![Proyección en perspectiva frente a ortográfica: en perspectiva el volumen de visión es una pirámide truncada entre Near y Far clip plane; en ortográfica es un prisma](img/07/perspectiva-ortografica.png)

#### Configuración del componente Camera
| Propiedad | Para qué sirve |
| --- | --- |
| Clear Flags | Qué se pinta en las zonas vacías; útil para renderizar elementos por separado con diferentes cámaras |
| Background | Color de fondo |
| Projection | Perspective (campo de visión, Field of View, y opción Physical Camera para una cámara más realista) u Orthographic (tamaño/distancia, Size) |
| Clipping Planes | Plano más cercano (Near) y más lejano (Far) que se renderizan |
| Depth | Orden de renderizado entre cámaras |
| Target Display | En qué pantalla se renderiza la cámara |

![Inspector de Camera: Clear Flags = Skybox, Projection = Orthographic, Size = 5, Clipping Planes Near 0.3 / Far 1000, Depth 0, Target Display = Display 1](img/07/inspector-camera.jpg)

### Entorno
El entorno es el **espacio simulado** donde el jugador interactúa. Incluye tanto los elementos visuales como los de gameplay, y debe reforzar el estilo artístico, la narrativa, la jugabilidad y el diseño de nivel, y la experiencia general. Todos sus elementos deben diseñarse de forma coherente y unificada, a nivel visual y jugable, y complementarse con los demás elementos del juego.

Se distingue entre entornos **3D**, **2D** y la combinación de ambos (**2.5D**).

#### Entorno 3D
| Elemento | Claves |
| --- | --- |
| Modelos 3D | Geometría optimizada: buen resultado con la menor geometría posible (equilibrio entre detalle y eficiencia). Preparación para la integración: añadir componentes (animación, colisión, físicas, materiales, scripts…) y crear un prefab. Aplica a todo: player, enemigos, terreno, objetos, plataformas… |
| Generación de nivel | **Herramientas de terreno**: esculpir con pinceles, pintar y combinar texturas, generar elementos sobre el terreno (árboles, piedras, vegetación, hierba). Tienen limitaciones porque el terreno es un *heightmap*. **Modelos 3D**: diseño de nivel más preciso, completan el terreno, más atención al detalle. |
| Materiales | En videojuegos se limitan mucho: el mínimo posible de materiales y texturas. Se aplican a la UV del modelo completo. Mapas: brillo, metálico, emisión, normales, altura (height). |
| VFX | **Shaders**: efectos sobre el material, simulan modificar la mesh, amplían las posibilidades del material y permiten animarlo. **Partículas**: añaden efectos a la escena generando geometría (normalmente planos 2D) que se adapta a un volumen o forma. |

En 2021-22 se añade que una escena 3D tiene un coste de rendimiento alto y hay que optimizarla con planos u objetos *LowPoly* y **LOD** (*level of detail*).

#### Entorno 2D
| Elemento | Claves |
| --- | --- |
| Sprites | Estilos más populares: tradicional, pixel art (tilemaps), render desde 3D, animación por huesos. Hay que diseñarlos con una resolución adecuada. Se pueden combinar con un mapa de normales para recibir luces 2D. |
| Generación de nivel (capas) | Más sencillo de diseñar. Se usan capas de profundidad o de render. Formas combinables: **Tilemap** (dibujar tiles), **Sprite Shape** (creación de curvas) y sprites sueltos. En 2021-22 se añade que se usa el eje Z para la profundidad. |
| VFX | **Animaciones**: efectos creados a mano, precisos. **Shaders**: igual que en 3D, permiten animar sprites. **Partículas**: pueden sustituir a las animaciones, pero son menos precisas. |

Tilemap y Sprite Shape se desarrollan en los temas 12 y 13.

### Iluminación

#### Iluminación en videojuegos
La iluminación afecta a la experiencia de juego, refuerza la narrativa visual y crea diferentes ambientes. Transmite sensaciones y emociones con más profundidad que el color, y se usa para llamar la atención del jugador sobre puntos del mapa, personajes u objetos.

- **Ambiente:** representa una historia o crea una estética característica, y transmite sensaciones. Ejemplos: tonos fríos para tristeza o soledad; tonos cálidos para felicidad o calidez; puntos de luz para guiar al jugador en la oscuridad o captar su atención; luz natural para estimar la hora.
- **Color:** igual que el color, la luz transmite sensaciones y emociones, con la ventaja de que **afecta al volumen, la textura y los detalles**.
- **Puntos de interés:** la luz capta la atención del jugador indicando peligros, objetos, pistas, localizaciones… El diseñador puede guiar al jugador con ella e incluso usarla como mecánica.

#### Sistemas de iluminación en Unity
| Sistema | Características |
| --- | --- |
| Iluminación 3D | Más antiguo y optimizado. Más sencillo de utilizar. Afecta por defecto a todos los elementos 3D de la escena. |
| Iluminación 2D | Más nuevo. Utiliza el **Universal Render Pipeline** (URP), que hay que configurar. Permite iluminar sprites. |

#### Luces 3D
Todas las luces comparten ajustes: **tipo y color**, **forma**, **intensidad**, **sombras** y **efectos** (halo, flare, forma…).

| Tipo | Comportamiento | Uso |
| --- | --- | --- |
| Directional Light | Simula una fuente lejana (el sol). Ilumina toda la escena por igual: solo importa la dirección, no la posición ni la distancia. Permite sombras globales. | Luz principal en exteriores; luz base del escenario |
| Point Light | Emite en todas direcciones desde un punto, con alcance limitado (Range). Solo afecta a los objetos dentro de su radio. Puede proyectar sombras según configuración y rendimiento. | Bombillas, antorchas, lámparas; acentuar zonas |
| Spot Light | Emite en forma de cono, con dirección, alcance y ángulo. Control preciso de qué se ilumina. | Focos, linternas; guiar la atención, crear tensión o dramatismo |
| Area Light | Emite desde una superficie, no desde un punto. Luz suave y realista con sombras más naturales. **Solo funciona con iluminación bakeada**, no en tiempo real. | Interiores (ventanas, pantallas, paneles); no para luces dinámicas |

#### Configuración de la iluminación de la escena
`Window > Rendering > Lighting` permite configurar la iluminación de la escena y crear lightmaps. En la pestaña **Environment** se cambia el **Skybox**, se configura la iluminación ambiental y se añade y ajusta la **niebla (Fog)**.

![Ventana Lighting, pestaña Environment: Skybox Material = Default-Skybox, Sun Source, Environment Lighting y Reflections con Source = Skybox, Fog desactivada, botón Generate Lighting](img/07/ventana-lighting.jpg)

- **Lightmap:** textura que almacena la iluminación y las sombras precalculadas de la escena. Se aplica a objetos estáticos y no se recalcula durante el juego, así que mejora el rendimiento al reducir los cálculos de iluminación en tiempo real.
- **Light baking:** proceso que calcula la iluminación antes de ejecutar el juego y genera los lightmaps que luego se aplican a los objetos. Su objetivo es optimizar el rendimiento manteniendo una iluminación realista.

![Escena con luces de colores (izquierda) y el lightmap generado con la luz y las sombras horneadas (derecha)](img/07/lightmap.png)

#### Luces 2D (componente Light 2D)
| Tipo (Light Type) | Comportamiento | Uso |
| --- | --- | --- |
| Global | Ilumina toda la escena 2D de forma uniforme; no tiene posición ni dirección. Afecta a todos los sprites según sus capas (Target Sorting Layers) y define el tono general. | Luz base del nivel, combinada con otras luces para dar detalle y contraste |
| Spot (Point en versiones antiguas) | Emite desde un punto con alcance definido (Radius Inner/Outer), en todas direcciones o en un ángulo concreto (Inner/Outer Spot Angle), con Falloff Strength. | Antorchas, lámparas, puntos de interés; contraste y profundidad |
| Sprite | Ilumina usando la forma de un sprite (luz personalizada). No es una luz general, sino decorativa y puntual. | Dar estilo y dinamismo; reforzar acciones o estados |
| Freeform | Forma de luz personalizada que se dibuja sobre el escenario (Edit Shape). | Zonas irregulares: arquitectura, cuevas; iluminación ambiental localizada |

![Light 2D Global (Color, Intensity 1.28, Target Sorting Layers = All) y Spot (Intensity 1.7, Radius Outer 5.14, Inner/Outer Spot Angle 360, Falloff Strength 0.645)](img/07/luces-2d-global-spot.png)

![Light 2D Sprite (Sprite = Sprite Cookie) y Freeform (Intensity 0.7, Falloff 2.35, Edit Shape)](img/07/luces-2d-sprite-freeform.png)

### Organización de la escena (curso 2021-22)
La presentación de 2021-22 abre el tema con la organización del proyecto (que se trata en el tema [10 · Organización de un proyecto](10-organizacion-proyecto.md)) y propone agrupar la **Hierarchy** por funciones:

| Grupo | Contenido |
| --- | --- |
| Managers o Systems | GameObjects que controlan opciones generales del gameplay |
| UI | Elementos de la interfaz |
| Player | Todo lo que corresponde al personaje controlado por el jugador |
| Camera | Opciones de cámara, cinemáticas o cambios de plano |
| Enemies | Enemigos del nivel o escena |
| Gameplay o Interactables | Elementos interactuables del nivel |
| LevelAssets o Terrain | Elementos estáticos del nivel |
| Lighting | Iluminación aplicada en diferentes puntos de la escena |

También propone **priorizar componentes** en el Inspector:
- Principales: scripts que controlan el GameObject, Rigidbody, Collider, Animator.
- Secundarios: Mesh o Sprite Renderer, otros GameObjects, Audio, partículas.

## Ejemplo práctico: escenas de cámara, luces y entorno

No hay scripts: el ejemplo consiste en escenas montadas en el editor. Los objetos separadores (`-----Camera-----`, `-----Lighting-----`, `-----Environment-----`) aplican la organización de la Hierarchy vista en teoría.

### Objetos de la escena: `3DScene` (2024-25, base)
Proyecto `U04_Entorno/2024-25_U4_Entorno`, escena `Assets/Scenes/3DScene.unity`, montada con modelos low poly del pack `rpgpp_lt` (prefabs en `Assets/Prefabs/`, solo MeshFilter + MeshRenderer).
- **Main Camera** (tag MainCamera): Camera, AudioListener y un componente de imagen extra (aparece como `Class124`, probablemente Flare Layer).
- **-----Lighting-----**: Directional Light - Main y Directional Light - Support (luz principal y de relleno), cuatro Point Light y una Spot Light, todas con el componente Light.
- **Environment**: grupos Vegetation (Bushes, Flowers&Plants, Trees, Grass), Props, Path (Wood_path, Terrain_path), Rocks, Sky, Terrain y Buildings, formados por instancias de prefabs.
- **ert**: esfera de prueba (MeshFilter, MeshRenderer, SphereCollider).

El mismo proyecto contiene escenas 2D (`2D - Sprites-SpriteShape`, `2D-Tilemap`, `2D - MyTileset`) que corresponden a los temas 11 (Entorno 2D), 12 (Tilemap) y 13 (SpriteShape).

### Otras versiones de la escena
- **2022-23** (`2022-23_U5_ElementosVideojuego`, `3DScene`): la misma escena con menos luces (Directional Light y tres Point Light) y la misma jerarquía `Environment`.
- **2021-22 `U5_3DLights`** (`3DScene`): versión inicial de la escena 3D con Directional Light y el entorno agrupado en Vegetation, Props, Path, Rocks, Sky, Terrain y Buildings.
- **2021-22 `U5_Camera`** (`SampleScene`): escena de pruebas para la cámara. Main Camera, Directional Light, un **Player** de cápsulas (MeshFilter, MeshRenderer, CapsuleCollider) y un **Terrain** de cubos y esferas con colliders (Mountains, Objects).
- **2021-22 `U5_2DLights`** (URP 2D, paquete `render-pipelines.lightweight`): escena `Date Night` con todos los tipos de Light 2D. Global Light 2D (Intensity 0.3, color malva, sin normal map), tres Point Light 2D (Intensity 1.7, Falloff 0.645, colores rosa, azul y naranja), dos Sprite Light 2D (cookie `Sprite Cookie.png`) y una Freeform Light 2D verde (Intensity 0.7). Las luces puntuales y de sprite usan normal maps (`m_UseNormalMap = 1`). Dos jugadores (**Player_Blue**, **Player_Pink**: Rigidbody2D con gravityScale = 5, CircleCollider2D, GFX con SpriteRenderer + Animator) sobre plataformas. Una segunda escena, `Space Example`, tiene Point Light 2D + Global Light 2D sobre un fondo y una roca. Las capturas de las luces 2D de la presentación salen de esta escena.
- **2021-22 `U5_PartesVideojuego`**: *2D Game Kit* de Unity, usado como ejemplo de juego completo donde se aprecian los cuatro elementos (personaje Ellen, cámara, entorno con tilemaps e iluminación). Es un paquete de terceros: no se documentan sus scripts.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Silueta | Forma exterior del personaje; debe identificarlo, comunicar su personalidad y distinguir aliados de enemigos |
| Métricas de personaje | Parámetros jugables (velocidad, salto, salud, rango…) que se equilibran y se asocian a controles |
| Proyección ortográfica | Proyección perpendicular al plano: el tamaño no cambia con la distancia |
| Proyección en perspectiva | Proyección desde un punto: los objetos lejanos se ven más pequeños |
| Clipping Planes | Distancias Near y Far entre las que la cámara renderiza |
| Parallax scrolling | Capas que se desplazan con la cámara para dar profundidad en 2D |
| Heightmap | Mapa de alturas con el que se genera el terreno; limita la forma que puede tener |
| Lightmap | Textura con la iluminación y las sombras precalculadas de objetos estáticos |
| Light baking | Cálculo previo de la iluminación que genera los lightmaps |
| URP | Universal Render Pipeline, necesario para la iluminación 2D (Light 2D) |
