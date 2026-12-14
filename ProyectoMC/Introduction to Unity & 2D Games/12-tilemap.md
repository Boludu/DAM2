# 12 · Tilemap

> **Fuentes:** presentaciones `U04_Unity2D/2025-26_Unidad 4 - Tilemap.pptx`, `U04_Unity2D/2025-26_Unidad 4 - Tilemap_ Creación de Tilemap.pptx`, `U04_Unity2D/2025-26_Unidad 4 - Integración_ Entorno2D_ Tilemap.pptx`, `U06_Entorno 2D/2023-24_U6_Entorno2D_ Tilemap.pptx`, `U06_Entorno 2D/2022-23_U6_Entorno2D_ Tilemap.pptx` · proyectos `U04_Unity2D/2025-26_Tilemap_example` (Unity 6000.3.4f1) y `U06_Entorno 2D/2022-23_U6_Entorno2D` (Unity 2021.3.10f1)
> **Versiones:** base 2025-26 (presentación más estructurada, con recomendaciones de uso; `TilemapPlayerMovement` con colisión por Raycast y ajuste al centro de la celda) · añadido de 2023-24/2022-23: detalle de Grid, Tilemap Renderer y herramientas de la Tile Palette, creación de sprites 1x1, escena `2DTilemap` con capas y `PKMNMovement` (curso 2022-23) · "Integración: Entorno2D: Tilemap" 2025-26 es idéntica a la de 2023-24 · el proyecto 2023-24 solo contiene SpriteShape (ver [13 · SpriteShape](13-spriteshape.md))
> **Anterior:** [11 · Entorno 2D: sprites y sorting layers](11-entorno-2d.md) · **Siguiente:** [13 · SpriteShape](13-spriteshape.md)

## Objetivos
- Explicar qué son un tilemap, un tileset y un tile.
- Importar y recortar un tileset correctamente (Sprite Mode Multiple, Pixels Per Unit, sin filtro ni compresión).
- Crear un Grid con varios Tilemaps como capas y pintarlos con la Tile Palette.
- Añadir colisiones eficientes con Tilemap Collider 2D + Composite Collider 2D.
- Diseñar un tile base que se repite y ampliarlo a un tileset.
- Programar un movimiento por casillas (estilo Pokémon) que se detiene ante obstáculos.

## Teoría

### Tilemap, tileset y tile
- Un **tilemap** es un sistema de construcción de escenarios a partir de piezas repetibles llamadas **tiles**. Se trabaja sobre una rejilla y facilita la construcción, organización y mantenimiento del nivel.
- Un **tileset** es una imagen compuesta por múltiples sprites organizados en una cuadrícula. Cada sprite es un tile, pensado para encajar con otros y formar estructuras más grandes.
- El tileset es una fuente de piezas reutilizables: se extraen sprites individuales → se convierten en tiles → se usan dentro del tilemap.

### Componentes fundamentales

| Elemento | Qué hace |
| --- | --- |
| **Grid** | Define la rejilla del mundo: tamaño de celda, separación entre celdas, tipo de celda (rectangular, isométrica, hexagonal…) y orientación/inclinación. Es el sistema de referencia espacial: todos los tilemaps son siempre hijos de un objeto Grid. |
| **Tilemap** | Almacena los tiles colocados en la rejilla, gestiona su orientación y permite modificar el color y el frame rate de los tiles animados. Suele representar una capa lógica (suelo, fondo, decoración, colisiones). |
| **Tilemap Renderer** | Renderiza el Tilemap. Configuración análoga al Sprite Renderer: lo más importante son **Sorting Layer** y **Order in Layer** (capa a la que pertenece y posición dentro de ella). |
| **Tile Palette** | Ventana de edición (asset) que contiene los tiles y las herramientas de pintura. |
| **Tile** | Asset asociado a un sprite y registrado en la Tile Palette. |
| **Tilemap Collider 2D / Composite Collider 2D** | Colisiones del tilemap (ver más abajo). |

Dentro de un mismo Grid se pueden crear tantos Tilemaps como hagan falta; cada uno actúa como una capa independiente (fondos, terrenos, decoraciones, colisiones), igual que se organizaban los sprites por capas en el [tema anterior](11-entorno-2d.md).

![Tilemap con colliders por capas](img/12/tilemaps-por-capas.png)

### Crear el Grid
Hierarchy > **2D Object > Tilemap** y elegir el tipo de celda: Rectangular, Hexagonal - Pointed-Top, Hexagonal - Flat-Top, Isometric o Isometric Z as Y. Unity crea dos objetos: el principal con el componente **Grid** y un hijo con **Tilemap** y **Tilemap Renderer**.

![Menú 2D Object > Tilemap](img/12/menu-crear-tilemap.jpg)

### Importación y preparación del tileset
Configuración del Inspector de la textura:
- **Sprite Mode: Multiple** (un tileset es un sprite múltiple).
- **Pixels Per Unit** = tamaño de cada celda en píxeles. Ejemplo: tiles de 16x16 → Pixels Per Unit = 16. Varía según el tileset.
- **Filter Mode: Point (no filter)**, para que el pixel art no se vea borroso.
- **Compression: None**.

![Import Settings del tileset: Multiple, 16 PPU, Point, sin compresión](img/12/import-tileset.jpg)

Después, en el **Sprite Editor** se recorta el tileset: Slice con **Type = Grid By Cell Size** (recomendado), con el tamaño de celda correcto (en el ejemplo, Pixel Size 16 x 16), y se pulsa *Slice* y *Apply*. Los sprites recortados son la base para crear los tiles.

![Sprite Editor: Slice por Grid By Cell Size](img/12/sprite-editor-grid-by-cell-size.jpg)

### Tile Palette
**Window > 2D > Tile Palette**. Es la herramienta con la que se crean y dibujan los tilemaps. Para crear una paleta:
1. Abrir la ventana y elegir **Create New Palette**, ajustando sus parámetros.
2. Arrastrar el tileset (los sprites importados) sobre la rejilla de la paleta.
3. Guardar los tiles generados en una carpeta.

Herramientas (barra superior, de izquierda a derecha):

| Herramienta | Uso |
| --- | --- |
| Seleccionar | Selecciona los tiles deseados. |
| Mover | Mueve los tiles seleccionados. |
| Dibujar (pincel) | Pinta un único tile o el conjunto seleccionado. |
| Rectángulo | Dibuja un rectángulo repitiendo el tile o el conjunto seleccionado. |
| Cuentagotas | Selecciona tiles ya colocados (copiar tiles existentes). |
| Borrar | Borra tiles. |
| Rellenar | Rellena el espacio vacío con el tile seleccionado. |

El desplegable **Active Tilemap** indica en qué Tilemap (capa) se está pintando.

![Tile Palette con la paleta BasicTiles y Active Tilemap = Default_Tilemap](img/12/tile-palette.jpg)

### Colliders en Tilemap
Los tilemaps pueden usar colisiones de forma eficiente combinando dos componentes:
- **Tilemap Collider 2D**: genera un collider en cada tile. Configuración habitual: activar **Used By Composite** y añadir un Composite Collider 2D.
- **Composite Collider 2D**: agrupa todos los colliders en uno solo, mejorando el rendimiento y la limpieza de las colisiones. Requiere un **Rigidbody 2D** con Body Type **Static**. Permite configurar el offset y la geometría (en la captura, Geometry Type = Outlines).

![Tilemap Collider 2D](img/12/tilemap-collider-2d.jpg)
![Rigidbody 2D Static + Composite Collider 2D](img/12/composite-collider-2d.jpg)

### Recomendaciones de uso (curso 2025-26)
El tilemap se usa para:
- Escenarios estáticos.
- Fondos y decoraciones repetitivas.
- Suelos y plataformas estáticos.

Los objetos interactivos individuales o con lógica propia **no** deben formar parte del tilemap: se crean como GameObjects aparte.

### Creación de tiles propios
Un tilemap requiere una cuadrícula común para crear todos los tiles: todos deben guardar relación y coherencia. Antes de dibujar hay que definir:
- El estilo artístico.
- Una resolución como unidad base (recomendado 16x16 px en 2022-23/2023-24; 32x32 en el ejemplo de 2025-26).
- Cuántos tiles se necesitan.

Tipos de tiles más usados: **sólidos** (base) y **con transparencia** (se colocan sobre otro tile).

**Tile base.** A partir de un tile base se crean muchas variantes. Requisitos: resolución 1x1 (una sola celda), debe encajar consigo mismo, la textura debe poder repetirse infinitamente y la repetición debe suavizarse. Pasos:
1. Crear un documento de dibujo 1x1 con la resolución elegida.
2. Dibujar la textura.
3. Comprobar la repetición: en 2022-23/2023-24 aplicando un desplazamiento en X y en Y y corrigiendo las juntas; en 2025-26 (Krita) con el **Modo Envolvente** (`Shift + W`), que dibuja previsualizando las conexiones del tile consigo mismo.
4. Guardar el documento: se reutilizará después.

**Tileset.**
1. Nuevo lienzo con resolución múltiplo de la base (por ejemplo, base 32x32 → lienzo 192x320). En el ejemplo 2022-23 se crean 9 tiles y se usa una resolución de 50 dejando 1 px de separación entre tiles.
2. Activar una cuadrícula del tamaño base (Krita: *Preferencias > Paneles > Cuadrícula y guías*; o reglas como ayuda).
3. Importar el tile base en cada casilla. En Krita: arrastrar el documento `.kra` e **insertarlo como nueva capa de archivo**, de modo que al editar la base se actualizan todas las copias (evitar duplicar).
4. Con la base y la cuadrícula crear lados, esquinas, variantes o nuevas bases y elementos.
5. Añadir variedad (2025-26): agrupar bases en bloques de 9 (3x3), modificar la base con máscaras de grupo, añadir capas nuevas y no olvidar ninguna esquina.

**En Unity:** exportar como PNG sin fondo, importarlo y configurarlo como en el apartado de importación, crear o añadir a una Tile Palette y dibujar el nivel.

## Ejemplo práctico: movimiento por casillas sobre un tilemap

### Objetos de la escena
Proyecto 2025-26 (`Assets/Scenes/SampleScene.unity`). Nota: esta escena no contiene ningún Grid ni Tilemap, solo el jugador; el valor de `blockingLayer` no se ha podido leer del prefab:
- **Main Camera**: Camera, AudioListener.
- **Tilemap_Player** (prefab): BoxCollider2D, TilemapPlayerMovement (cellSize = 1, moveSpeed = 5, checkCollisionDistance = 0.02, blockingLayer asignado en el prefab, valor no legible); hijo **Square** con SpriteRenderer.

Proyecto 2022-23 (`Assets/Scenes/2DTilemap.unity`):
- **Grid**: Grid, Rigidbody2D (Static), CompositeCollider2D.
  - **Background_Tilemap**: Tilemap, TilemapRenderer.
  - **Default_Tilemap**: Tilemap, TilemapRenderer, TilemapCollider2D (la capa que colisiona).
  - **Foreground_Tilemap**: Tilemap, TilemapRenderer.
- **Square**: SpriteRenderer, PKMNMovement (playerSpeed = 6).
- **sin título**: SpriteRenderer (sprite dibujado a mano).
- Paletas `Main Palette.prefab` y `MyPalette.prefab` en `Assets/Art/Sprites/Environment/Tileset/`; Sorting Layers del proyecto: Sky, Background II, Background I, Default, Foreground II, Foreground I.

### Scripts

#### `TilemapPlayerMovement.cs` (2025-26)
Mueve al jugador de celda en celda: avanza suavemente hasta el centro de la celda destino, y solo cuando ha llegado lee la entrada, comprueba con un Raycast si la siguiente celda está bloqueada y, si no lo está, fija la nueva celda destino.

```csharp
using UnityEngine;

[RequireComponent(typeof(Collider2D))]
public class TilemapPlayerMovement : MonoBehaviour
{ 
    [Header("Grid")]
    public float cellSize = 1f;

    [Header("Movement")]
    public float moveSpeed = 5f;

    [Header("Collision")]
    public LayerMask blockingLayer;
    public float checkCollisionDistance = 0.02f;

    private Vector3 targetCenter;

    void Awake()
    {
        targetCenter = SnapToCenter(transform.position);
        transform.position = targetCenter;
    }

    void Update()
    {
        // 1- Movimiento hacia el centro objetivo.
        transform.position = Vector3.MoveTowards(transform.position, targetCenter, moveSpeed * Time.deltaTime);

        // 2- Si aún no ha llegado al centro, NO se lee input --> return termina la función
        if (!IsAtTargetCenter()) return;

        // Asegura quedar exactamente centrado
        transform.position = targetCenter;

        // 3- Captura input
        Vector2 dir = GetInputs();
        if (dir == Vector2.zero) return;

        // 4- Colisión por Raycast antes de aceptar el paso desde el centro
        Vector2 origin = (Vector2)targetCenter;
        float distance = cellSize + checkCollisionDistance;

        RaycastHit2D hit = Physics2D.Raycast(origin, dir, distance, blockingLayer);
        if (hit.collider != null)
        {
            // Si hay obstáculo se para
            return;
        }

        // 5- Si llega hasta aquí fija el siguiente centro destino (siguiente celda)
        targetCenter = targetCenter + new Vector3(dir.x, dir.y, 0f) * cellSize;
    }

    private bool IsAtTargetCenter()
    {
        return (transform.position - targetCenter).sqrMagnitude <= 0.000001f;
    }

    private Vector2 GetInputs()
    {
        float x = Input.GetAxisRaw("Horizontal");
        float y = Input.GetAxisRaw("Vertical");

        // Elimina la diagonal, el return hace que solo salga un valor posible
        if (Mathf.Abs(x) > 0.1f) return new Vector2(Mathf.Sign(x), 0f);
        if (Mathf.Abs(y) > 0.1f) return new Vector2(0f, Mathf.Sign(y));

        return Vector2.zero;
    }

    private Vector3 SnapToCenter(Vector3 worldPos)
    {
        float x = 0.5f + Mathf.Round(worldPos.x / cellSize) * cellSize;
        float y = 0.5f + Mathf.Round(worldPos.y / cellSize) * cellSize;
        return new Vector3(x, y, worldPos.z);
    }
}

```

**Cómo funciona:**
- `[RequireComponent(typeof(Collider2D))]` obliga a que el objeto tenga un collider (en el prefab, BoxCollider2D).
- **`Awake`**: `SnapToCenter` redondea la posición inicial a la rejilla y le suma `0.5f`, porque en un Grid de celdas de 1 unidad los centros de las celdas están en coordenadas `x.5`. El jugador empieza colocado exactamente en el centro de una celda y ese punto es el primer `targetCenter`.
- **`Update`**, en cinco pasos:
  1. `Vector3.MoveTowards` acerca al jugador al `targetCenter` a `moveSpeed` unidades por segundo (multiplicado por `Time.deltaTime`).
  2. Mientras no ha llegado (`IsAtTargetCenter()` compara la distancia al cuadrado con un umbral muy pequeño, `sqrMagnitude` evita la raíz cuadrada), el `return` sale del método: no se lee entrada a mitad de casilla, así el movimiento nunca queda entre dos celdas.
  3. Al llegar, se fuerza la posición exacta y `GetInputs()` devuelve una dirección de un solo eje: si hay entrada horizontal devuelve `(±1, 0)` y no llega a mirar la vertical, por lo que se eliminan las diagonales (la horizontal tiene prioridad). Sin entrada devuelve `Vector2.zero` y no se hace nada.
  4. `Physics2D.Raycast` lanza un rayo desde el centro actual en la dirección elegida, de longitud una celda más un margen (`checkCollisionDistance`), y solo contra las capas de `blockingLayer`. Si toca un collider (por ejemplo, el Composite Collider de la capa de colisiones del tilemap), el paso se cancela.
  5. Si la celda está libre, el nuevo `targetCenter` es el centro de la celda vecina (`dir * cellSize`), y en los frames siguientes el paso 1 desplaza al jugador hasta allí.

> [!NOTE] Ampliación
> El jugador no debe estar en ninguna capa incluida en `blockingLayer`: el rayo parte del centro de su propio BoxCollider2D y, con la opción por defecto *Queries Start In Colliders* de Physics 2D, se detectaría a sí mismo. Además, el `0.5f` de `SnapToCenter` está pensado para `cellSize = 1`; con otro tamaño de celda habría que usar `cellSize * 0.5f`.

#### `PKMNMovement.cs` (curso 2022-23)
Primera versión del mismo movimiento por casillas, sin comprobación de colisiones.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PKMNMovement : MonoBehaviour
{
    private Vector3 moveTarget;
    public float playerSpeed;

    private void Start()
    {
        //Colocar sprite en el centro, siempre que lo movamos, al sumar 1 en una dirección, encajará con el centro del tile.
        moveTarget = transform.position;
    }
    void Update()
    {
        float xAxis = Input.GetAxisRaw("Horizontal");
        float yAxis = Input.GetAxisRaw("Vertical");

        //Moverá el player hacia un punto específico, coincide con el centro de cada tile
        transform.position = Vector3.MoveTowards(transform.position, moveTarget, playerSpeed * Time.deltaTime);

        //moveTarget - Definir tile
        if (Vector3.Distance(transform.position, moveTarget) < 0.05f)
        {
            if (Mathf.Abs(Input.GetAxisRaw("Horizontal")) == 1)
            {
                moveTarget += Vector3.right * (int) xAxis;
            }
            else if (Mathf.Abs(Input.GetAxisRaw("Vertical")) == 1)
            {
                moveTarget += Vector3.up * (int) yAxis;
            }
        }
    }
}
```

**Diferencias con la versión 2025-26:**
- No ajusta la posición a la rejilla: el comentario de `Start` indica que el sprite debe colocarse **a mano** en el centro de un tile; desde ahí, sumando 1 en cualquier dirección, siempre cae en el centro de otro tile.
- Acepta un nuevo destino cuando está a menos de `0.05f` del actual (sin forzar la posición exacta).
- La prioridad horizontal se consigue con `if / else if` sobre `Mathf.Abs(...) == 1`.
- No hay Raycast: el jugador atraviesa cualquier tile. La versión 2025-26 añade la comprobación de obstáculos y los parámetros `cellSize` y `blockingLayer`.

### Cómo funciona
```mermaid
flowchart TD
    A[Awake: ajustar al centro de la celda] --> B[Update: MoveTowards hacia targetCenter]
    B --> C{¿Ha llegado al centro?}
    C -- No --> B
    C -- Sí --> D[Leer input sin diagonales]
    D --> E{¿Dirección distinta de cero?}
    E -- No --> B
    E -- Sí --> F{Raycast contra blockingLayer}
    F -- Obstáculo --> B
    F -- Libre --> G[targetCenter += dir * cellSize]
    G --> B
```

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Tilemap | Mapa construido con piezas repetibles (tiles) sobre una rejilla. |
| Tileset | Imagen con varios sprites en cuadrícula que encajan entre sí. |
| Tile | Asset asociado a un sprite, registrado en una Tile Palette. |
| Grid | Componente padre que define la rejilla (tamaño, separación, tipo de celda, orientación). |
| Tilemap Renderer | Dibuja el Tilemap; se ordena con Sorting Layer y Order in Layer. |
| Tile Palette | Ventana con los tiles y las herramientas de pintura (Window > 2D > Tile Palette). |
| Tilemap Collider 2D | Genera un collider por cada tile. |
| Composite Collider 2D | Une los colliders en uno solo; necesita Rigidbody 2D Static. |
| Grid By Cell Size | Modo de recorte del Sprite Editor por tamaño de celda en píxeles. |
| Movimiento por casillas | El personaje se desplaza de centro de celda a centro de celda (`MoveTowards` + destino discreto). |

## Errores comunes
Las presentaciones no tienen una sección de errores. Lo siguiente es una deducción a partir de sus indicaciones, no contenido literal del curso.

> [!NOTE] Ampliación
> Indicaciones de las presentaciones que conviene no saltarse (las consecuencias concretas no vienen en las fuentes):
> - Ajustar Pixels Per Unit al tamaño del tile.
> - Desactivar el filtrado (*Point (no filter)*) y la compresión del tileset.
> - Para el Composite Collider 2D: activar *Used By Composite* en el Tilemap Collider 2D y usar un Rigidbody 2D estático.
> - No incluir en el tilemap objetos interactivos o con lógica propia.
