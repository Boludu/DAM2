# 11 · Entorno 2D: sprites y sorting layers

> **Fuentes:** presentaciones `U04_Unity2D/2025-26_Unidad 4 - Integración_ Proyecto 2D I.pptx`, `U04_Unity2D/2025-26_Unidad 4 - Entorno 2D.pptx`, `U06_Entorno 2D/2022-23_U6_Entorno2D.pptx`, `U06_Entorno 2D/2023-24_U6_Entorno2D.pptx` · proyectos `U06_Entorno 2D/2022-23_U6_Entorno2D` (Unity 2021.3.10f1), `U06_Entorno 2D/2023-24_U6_Entorno2D` (Unity 2022.3.10f1), `U04_Unity2D/2025-26_U4_Unity2D` (Unity 6000.2.9f1)
> **Versiones:** base teoría 2025-26 «Proyecto 2D I» (la presentación más completa: sistema de coordenadas, Sprite Renderer frente a Image, sprite sheets, Sprite Editor, forma recomendada de crear sprites múltiples) · añadido de 2022-23: cambios al crear un proyecto 2D, Draw Mode, consejos de integración de sprites, ejemplo de Z y la Z de los objetos «...Layer» · 2023-24 y 2025-26 «Entorno 2D»: texto idéntico a 2022-23 · proyectos: sin scripts propios de este tema (el único script, `PKMNMovement.cs` de 2022-23, está en la escena de Tilemap y se documenta en el tema [12 · Tilemap](12-tilemap.md))
> **Anterior:** [10 · Organización de un proyecto](10-organizacion-proyecto.md) · **Siguiente:** [12 · Tilemap](12-tilemap.md)

## Objetivos
- Crear un proyecto 2D y saber qué cambia respecto a uno 3D (cámara, luces, físicas y colliders 2D).
- Entender qué es un sprite y configurar su importación (Texture Type, Pixels Per Unit, Pivot, Filter Mode…).
- Recortar un sprite sheet con el Sprite Editor (Sprite Mode en Multiple + Slice).
- Ordenar el renderizado con Sorting Layers y Order in Layer, sabiendo que la Z no controla el orden.
- Organizar la jerarquía de una escena 2D por capas y tipos de asset.

## Teoría

### El proyecto 2D en Unity
Unity adapta el entorno al desarrollo 2D usando la plantilla 2D o añadiendo los packages 2D. **Unity no cambia: solo añade o usa funciones 2D.** Al crear un proyecto 2D:

- Se importan los assets/packages necesarios (2D Sprite, Tilemap, SpriteShape, etc.).
- La escena por defecto se orienta al plano **XY**.
- La cámara principal pasa a ser **ortográfica**.
- Desaparecen las luces (no se usan por defecto).
- Los sprites se configuran automáticamente al importarlos (curso 2022-23).
- Los colliders deben ser **2D** (Box Collider 2D, etc.) y la configuración de físicas pasa a ser **Physics 2D** (Rigidbody 2D).

![Project Settings > Physics 2D: Gravity (0, -9.81), Simulation Mode = Fixed Update y Layer Collision Matrix](img/11/physics-2d.jpg)

La diapositiva de 2022-23 muestra los ajustes de **Physics 2D** (Gravity X 0, Y -9.81; Simulation Mode Fixed Update; Layer Collision Matrix) y un objeto con **Box Collider 2D** (Size 1×1, Is Trigger, Used By Composite…) y **Rigidbody 2D** (Body Type Dynamic, Mass 1, Gravity Scale 1, Collision Detection Discrete).

### Sistema de coordenadas
- El plano principal de trabajo es el formado por los ejes **X** (horizontal) e **Y** (vertical).
- El eje **Z** es la **profundidad**: sirve para generar *parallax* y puede usarse para mecánicas o desplazamientos.
- **Alerta:** el eje Z **no controla el orden de renderizado** (ver [Profundidad](#profundidad)).

### Sprites y Sprite Renderer
Un **sprite** es una imagen 2D representada en un espacio virtual; es la base visual de cualquier proyecto 2D. Se asocia a un GameObject mediante el componente **Sprite Renderer**, que lo dibuja sobre un plano.

![Sprite Renderer con Sprite = SuperMario, Draw Mode Simple, Sorting Layer Default, Order in Layer 0](img/11/sprite-renderer.jpg)

| Opción del Sprite Renderer | Para qué sirve |
| --- | --- |
| Sprite | Qué sprite se dibuja. Se puede animar (cambiar de sprite). |
| Color | Añade un tinte al sprite. |
| Flip (X / Y) | Voltea el sprite en horizontal o vertical. |
| Draw Mode | Cómo se genera el sprite (Simple por defecto) (curso 2022-23). |
| Sorting Layer y Order in Layer | Determinan su orden de renderizado. |

> [!WARNING]
> No confundir el Sprite Renderer con los componentes **Image** y **RawImage**: estos son de **interfaz** y van dentro de un **Canvas**.

### Importar un sprite
Un sprite se añade importando un asset o arrastrando la imagen directamente al proyecto. Al importarlo hay que configurar bien sus parámetros en el Inspector, porque determinan cómo se comportará en el mundo.

![Import Settings de un sprite: Texture Type Sprite (2D and UI), Sprite Mode Single, Pixels Per Unit 2048, Mesh Type Tight, Pivot Center, Filter Mode Bilinear](img/11/import-settings.jpg)

| Parámetro | Función |
| --- | --- |
| Texture Type | Tipo de imagen: **Sprite (2D and UI)**. |
| Sprite Mode | Cantidad de sprites: **Single** o **Multiple** (extraer varios sprites de una imagen). |
| Pixels Per Unit | Cuántos píxeles caben en una unidad de Unity; gestiona las dimensiones del sprite. |
| Mesh Type | Geometría que forma el sprite (p. ej. Tight). |
| Pivot | Dónde se sitúa el pivote. |
| Sprite Editor | Botón que abre la ventana donde se configura, recorta y adapta el sprite. |
| Filter Mode | Suavizado de píxeles. |
| Compresión | Opciones de compresión: la resolución debe ser **divisible por 4**. |

En la captura del curso (Super Mario) se usa Pixels Per Unit = 2048, Mesh Type Tight, Pivot Center, Generate Physics Shape activado, Wrap Mode Clamp, Filter Mode Bilinear y Max Size 2048 con compresión Normal Quality.

> [!NOTE] Ampliación
> Para pixel art es habitual usar Filter Mode **Point (no filter)** y Compression **None** para que los píxeles no se emborronen; las diapositivas solo indican que Filter Mode gestiona el suavizado.

### Sprite sheets y Sprite Editor
Un **sprite sheet** (sprite múltiple) es una imagen que contiene varios sprites. Ventajas:
- **Organización:** agrupar por temática, grupo de sprites o lienzo, y agrupar animaciones.
- **Optimización:** muchos sprites a partir de un solo archivo de imagen.

Se configura poniendo **Sprite Mode en Multiple** y abriendo el **Sprite Editor** (desde la configuración del archivo). El Sprite Editor sirve para:
- Recortar sprites con **Slice**, que tiene dos modos: **Automático** y **Por celdas** (recorta según una cuadrícula).
- Ajustar el **pivote** de cada sprite.
- Usos avanzados: editor de huesos, ajuste de geometría y colisión, gestor de normales.
- Al terminar hay que pulsar **Apply**.

![Sprite Editor: Slice Type Automatic, Pivot Center, Method Delete Existing; a la derecha el panel Sprite con Name, Position, Border y Pivot](img/11/sprite-editor-slice.jpg)

En las capturas se ve un sprite sheet de vegetación recortado en modo Automatic (cada sprite queda como `spritesheet_vegetation_0`, `_1`…, con su Position, Border y Pivot editables), otro de un personaje con todos sus fotogramas, y el **Skinning Editor** del Sprite Editor (huesos, geometría y pesos) como ejemplo de uso avanzado.

**Forma recomendada de crear un sprite múltiple** (curso 2025-26):
1. Definir la unidad según la resolución deseada (ejemplo: pixel art, 32×32).
2. En el editor de imágenes, crear un proyecto de resolución muy superior y divisible por 4, con una cuadrícula de 32×32.
3. Dibujar cada elemento según su tamaño en la cuadrícula: si una piedra mide 3×1, ocupa 3 cuadrados de largo y 1 de alto.

**Forma recomendada de importarlo:**
1. Añadirlo como cualquier otro sprite.
2. Configurarlo como sprite múltiple y abrir el Sprite Editor.
3. Recortarlo con las opciones de Slice.
4. Aplicar y usar los nuevos sprites.

> [!WARNING]
> Los cortes son **rectangulares**: si el alto o el ancho de dos sprites se cruzan, no se recortarán correctamente.

### Prefabs de sprites
Es posible crear sprites nuevos juntando varios; para ello se crean **prefabs**, sobre todo si son GameObjects compuestos. Los prefabs guardan una configuración como plantilla y permiten actualizarla en todas las instancias. Al crear un prefab hay que (curso 2022-23):
- Colocar correctamente el **pivote**.
- Tener en cuenta las **jerarquías** (qué objeto es padre de cuál).

### Consejos para integrar sprites (curso 2022-23)
- Evitar tocar la **escala**: crear siempre los sprites a medida.
- Tener muy en cuenta el **eje Z**.
- Decidir cuántos sprite sheets hacer y qué sprites serán independientes del resto.
- Tener en cuenta la resolución y ajustar bien los **Pixels Per Unit**.

### Tags, Layers y Sorting Layers
Unity usa varias etiquetas, que se encuentran en la parte superior del Inspector de cualquier objeto o en *Project Settings > Tags and Layers*:

| Etiqueta | Uso |
| --- | --- |
| Tag | Identificar el tipo de objeto. |
| Layer | Físicas y cámaras (renderizado en cámara). |
| Sorting Layer | Orden visual en 2D. |

Todos los objetos tienen por defecto un Tag y un Layer.

### Sorting Layers y Order in Layer
Todo objeto con un **Sprite Renderer** (o similar) pertenece a una Sorting Layer. Las Sorting Layers funcionan como las carpetas de Photoshop: agrupan sprites por tipo y los renderizan por encima o por debajo de otras capas según el orden indicado.

- En el editor de layers se crean, eliminan y ordenan capas con **+** y **-**.
- El orden es como en la jerarquía: **la capa que está más abajo en la lista tiene prioridad** (se dibuja delante).
- Dentro de cada capa, **Order in Layer** ordena con más precisión: **a mayor número, más prioridad** (más delante).

![Sorting Layers del ejemplo: Sky, Background II, Background I, Default, Foreground II, Foreground I](img/11/sorting-layers.jpg)

Las capas del ejemplo del curso, de atrás hacia delante, son `Sky`, `Background II`, `Background I`, `Default`, `Foreground II` y `Foreground I` (son las que tiene definidas el proyecto de 2022-23 en `ProjectSettings/TagManager.asset`). Las diapositivas lo ilustran con sprites superpuestos (una roca delante de una nube, una roca delante de una columna) cuyo orden depende de su Sorting Layer y Order in Layer.

```mermaid
flowchart LR
    A[Sky] --> B[Background II] --> C[Background I] --> D[Default] --> E[Foreground II] --> F[Foreground I]
```
*Orden de dibujado: de izquierda (detrás) a derecha (delante). Dentro de cada capa decide Order in Layer.*

### Profundidad
Hablar de profundidad es hablar del eje **Z**.
- La Z permite crear un efecto **parallax**; para ello se usa la cámara en **perspectiva**, con la que los sprites más lejanos se ven más pequeños.
- **La posición en Z NO afecta al orden de renderizado:** un sprite en z = -150 se puede ver por encima de uno en z = 5 (curso 2022-23). El orden se controla con **Sorting Layers**.

![Vista 3D de una escena 2D: nubes, árboles y suelo separados en profundidad (Z)](img/11/profundidad-z.jpg)

### Organización de la escena
Organizar bien la jerarquía es crucial. Primero se definen las Sorting Layers (capas de profundidad) y en cada capa se ubican los sprites según la profundidad deseada. En la jerarquía se crean **objetos vacíos** para agrupar:

1. Un objeto principal (p. ej. `LevelAssets`).
2. Un objeto por cada layer, relacionado con su Sorting Layer: indica qué Sprite Renderers se colocan en ella.
3. Dentro de cada layer, un objeto por cada tipo de asset.
4. Un objeto para agrupar cada subtipo de asset.

![Jerarquía: LevelAssets > SkyLayer, BackgroundLayer, DefaultLayer (Terrain, Ruins, Vegetation > Trees, Bushes, Stones, Light), ForegroundLayer](img/11/jerarquia-capas.jpg)

**Posición en Z** (curso 2022-23): el objeto «...Layer» sitúa todo el grupo de objetos de esa capa donde se desee a escala general; el nivel más bajo, el sprite, sitúa el objeto en su posición concreta dentro de la capa.

## Ejemplo práctico: proyectos del tema
Los proyectos de este tema no tienen scripts sobre sprites o sorting layers; son escenas montadas en el editor y compartidas con los temas de Tilemap y SpriteShape.

### Objetos de la escena
- **2022-23 (`Assets/Scenes/2DTilemap.unity`)**: un sprite propio (`sin título 1.png`) con Sprite Renderer, un `Square` con Sprite Renderer y el script `PKMNMovement` (playerSpeed = 6), un `Grid` con tres Tilemaps (`Background_Tilemap`, `Default_Tilemap`, `Foreground_Tilemap`) y la Main Camera. Sorting Layers definidas: Sky, Background II, Background I, Default, Foreground II, Foreground I. El Tilemap y `PKMNMovement` se explican en [12 · Tilemap](12-tilemap.md).
- **2023-24**: solo escenas de SpriteShape (ver tema [13 · SpriteShape](13-spriteshape.md)); sin scripts.
- **2025-26**: incluye el asset de terceros *Forest sprite pack* con su escena demo `FOREST A.unity`, que sirve como ejemplo de organización: objetos vacíos agrupadores (`CLOUDS`, `Trees`, `Lights`, `platforms`, `WORLD forest` > `ROCK`, `BACKGROUNDS`, `GREENS`, `TREES`…) llenos de Sprite Renderers, y prefabs compuestos como `Tree` (Sprite Renderer + hijo `Tree leafs`) o `simple platform` (Sprite Renderer + Animator + hijo `Gear`). Su `SampleScene` está vacía (solo cámara).

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Sprite | Imagen 2D representada en un espacio virtual; base visual de un proyecto 2D. |
| Sprite Renderer | Componente que dibuja el sprite sobre un plano (sprite, color, flip, orden). |
| Cámara ortográfica | Cámara por defecto en 2D; sin perspectiva. |
| Pixels Per Unit | Píxeles de la imagen que caben en una unidad de Unity. |
| Pivot | Ubicación del pivote del sprite; se configura al importar o en el Sprite Editor. |
| Sprite sheet | Imagen con varios sprites (Sprite Mode Multiple). |
| Sprite Editor / Slice | Ventana para recortar sprites (automático o por celdas) y ajustar pivotes. |
| Sorting Layer | Grupo de renderizado 2D; la capa más abajo en la lista se dibuja delante. |
| Order in Layer | Prioridad dentro de una Sorting Layer; mayor número, más delante. |
| Parallax | Efecto de profundidad con la Z y cámara en perspectiva. |

## Errores comunes
- Usar **Image/RawImage** (UI, dentro de un Canvas) en lugar de **Sprite Renderer** para objetos del mundo.
- Pensar que la **Z ordena** el dibujado: hay que usar Sorting Layers y Order in Layer.
- Cambiar la **escala** de los sprites en vez de crearlos a medida y ajustar Pixels Per Unit.
- Dibujar un sprite sheet con elementos cuyos rectángulos se **cruzan**: Slice no los recorta bien.
- Usar texturas cuya resolución **no es divisible por 4**, lo que impide comprimirlas bien.
- Olvidar pulsar **Apply** en el Sprite Editor.
