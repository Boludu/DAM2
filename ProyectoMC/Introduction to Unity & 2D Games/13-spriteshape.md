# 13 · SpriteShape

> **Fuentes:** presentaciones `U04_Unity2D/2025-26_Unidad 4 - SpriteShape.pptx`, `U04_Unity2D/2025-26_Unidad 4 - SpriteShape_ Creación de SpriteShape.pptx`, `U04_Unity2D/2025-26_Unidad 4 - SpriteShape_v2.pptx`, `U06_Entorno 2D/2023-24_U6_Entorno2D_ SpriteShape.pptx`, `U06_Entorno 2D/2022-23_U6_Entorno2D_ SpriteShape.pptx` · proyectos `U05_Elementos de un videojuego/2021-22_U5_elementos/U5_SpriteShape` (Unity 2020.3.23f1), `U06_Entorno 2D/2023-24_U6_Entorno2D` (Unity 2022.3.10f1), `U04_Unity2D/2025-26_U4_Unity2D` (Unity 6000.2.9f1)
> **Versiones:** teoría base 2025-26 (presentación más completa y ordenada, más la presentación de creación de sprites) · añadido de 2023-24 (= `SpriteShape_v2` de 2025-26): `Order` de los Angle Ranges, resoluciones recomendadas, Wrap Mode `Repeat`, opciones del collider · añadido de 2022-23: esquinas con `Use Sprite Borders` desactivado · práctica base 2021-22 (único proyecto con escena y script propios del curso: `LevelTestSpriteShape` + `PlayerRetroMovement`) · 2022-23: el proyecto solo tiene la parte de Tilemap (ver [12 · Tilemap](12-tilemap.md)) · 2023-24 y 2025-26: solo escenas de ejemplo de terceros
> **Anterior:** [12 · Tilemap](12-tilemap.md) · **Siguiente:** [14 · Game Design Document (GDD)](14-gdd.md)

## Objetivos
- Explicar qué es un Sprite Shape y cuándo usarlo en lugar de un Tilemap.
- Crear y configurar un Sprite Shape Profile: Fill, Sides (Angle Ranges) y Corners.
- Preparar los sprites en el Sprite Editor (bordes y pivote) para que encajen en la curva.
- Crear un Sprite Shape en la escena y editar su forma con Edit Spline.
- Añadir colisión con Edge Collider 2D o Polygon Collider 2D y ajustarla desde el Sprite Shape Controller.
- Diseñar los sprites de relleno (1x1) y de borde (3x1 o 4x1) para que sean "tileables".

## Teoría

### Qué es un Sprite Shape
Un Sprite Shape es un tipo especial de sprite que genera formas adaptables mediante curvas y ajusta automáticamente los sprites asignados a esa forma. A diferencia de un sprite normal:

- La imagen no es fija: necesita una configuración (el *profile*) y **genera su propia geometría**.
- Un proyecto puede tener tantos Sprite Shapes como se quiera.
- Cada uno se compone de dos tipos de sprite: **contorno** (bordes) y **relleno**. Basta con uno de los dos, pero lo habitual es usar ambos.

**Cuándo usarlo:** superficies orgánicas o terrenos irregulares, donde un Tilemap no sirve porque hace falta más dinamismo y trabajar fuera de las celdas.

Para usarlo hay que conocer tres piezas:

| Pieza | Qué es |
| --- | --- |
| **Sprite Shape Profile** | Asset de configuración: qué sprites se usan y cómo se colocan |
| **Sprite Shape Controller** + **Sprite Shape Renderer** | Componentes del objeto de la escena |
| **Polygon Collider 2D** / **Edge Collider 2D** | Colliders compatibles |

### Preparar los sprites
Puntos clave para los sprites de un Sprite Shape:
- Compartir el mismo **PPU** (Pixels Per Unit).
- Coherencia visual entre ellos (y con el resto del arte: no debería notarse diferencia entre sprites y Sprite Shapes).
- Estar preparados para repetirse.
- Ser de contorno, de relleno o ambos.

Además de la configuración normal del sprite, en el **Sprite Editor** hay que:
1. Seleccionar el sprite (recuadro).
2. **Ajustar el borde** (Border): recorta el sprite en piezas. El corte debe caer justo donde se conectan las piezas.
3. **Modificar el pivote**: ajusta cómo se coloca el sprite sobre la curva del Sprite Shape.

![Sprite Editor: bordes del sprite de hierba dividido en tres piezas](img/13/sprite-editor-bordes.jpg)

*Las líneas verdes verticales del Sprite Editor son los bordes que separan inicio, centro y final.*

### Sprite Shape Profile
Es el núcleo del sistema: un Sprite Shape no funciona sin un profile asignado. Define qué sprites se usan y cómo se colocan según la curvatura. Se crea en la ventana Project: **Create > 2D > Sprite Shape Profile**.

![Inspector de un Sprite Shape Profile](img/13/sprite-shape-profile.jpg)

*Profile `Test Profile`: `Use Sprite Borders` activado, Fill `Rock Fill`, un Angle Range de 45 a -45 (Order 1) con tres sprites (`Grass Strip`, `Grass Top - With Flowers`, `Grass Top - With Small Rocks`) y la lista de Corners vacía.*

Secciones del profile:

- **Control Points** → `Use Sprite Borders`: dibujar o no los bordes del sprite.
- **Fill** (relleno): textura que se repite de forma controlada dentro del contorno, y su `Offset`.
  - Ocupa el interior del Sprite Shape.
  - Debe ser un sprite **tileable**: sus lados opuestos deben encajar entre sí.
- **Sides** (bordes, configurados en **Angle Ranges**): sprites divididos en tres piezas que encajan entre sí: 1) inicio o esquina izquierda, 2) centro, 3) final o esquina derecha.
- **Corners**: esquinas para formas rectas.

#### Angle Ranges
Deciden qué sprite de borde se usa según la orientación del borde.
- El **círculo** representa la dirección (la dirección del suelo). Según la dirección del segmento se genera un sprite u otro.
- Se define un ángulo haciendo clic en el borde del círculo (`Start` / `End`).
- Cada Angle Range puede tener **varios sprites** asignados: permite crear variedad (luego se elige cuál usa cada tramo desde el editor de la spline).
- **Order** (curso 2023-24): define la preferencia entre sprites cuando se solapan. El ángulo más horizontal representa el suelo y el más vertical una pared; si el rango horizontal tiene un `Order` mayor que el vertical, el suelo se verá por encima de la pared.

#### Corners
Para formas más rectas se pueden definir esquinas (Outer/Inner Top Left, Top Right, Bottom Left, Bottom Right).
- Se usa un sprite tipo **tileset**: el sprite se divide en 9 casillas y se añaden 4 más para las esquinas invertidas.
- Es un sistema intermedio entre Sprite Shape y Tilemap: aprovecha la adaptabilidad del Sprite Shape con un tileset.
- (Curso 2022-23) Para usarlo se **desactiva `Use Sprite Borders`** y se añaden los corners necesarios en la parte inferior del profile. Se coloca una esquina en cada vértice que no sea tangente.

![Sprite Shape con Corners de un tileset de castillo](img/13/corners.jpg)

### Crear el Sprite Shape en la escena
Con el profile configurado hay dos formas de crear el objeto:
- En la Hierarchy: **2D Object > Sprite Shape**.
- **Arrastrar el Sprite Shape Profile** directamente a la escena (forma recomendada).

Ambas generan un objeto con **Sprite Shape Renderer** y **Sprite Shape Controller**.

![Sprite Shape Renderer y Sprite Shape Controller en el Inspector](img/13/renderer-controller.jpg)

#### Sprite Shape Renderer
Cumple la misma función que un Sprite Renderer:
- Ajustar el tinte (`Color`) del Sprite Shape.
- Asignar `Sorting Layer` y `Order in Layer` (en la captura, `Front_Layer`, 0).

#### Sprite Shape Controller
- Asignar el **Profile**.
- Editar la forma con **Edit Spline**.
- Ajustar la geometría generada y su calidad (`Detail`, `Is Open Ended`, `Adaptive UV`, `Optimize Geometry`, `Corner Threshold`…).
- Controlar cómo se aplican los sprites y el comportamiento del relleno (`Stretch UV`, `Pixel Per Unit`, `Worldspace UV`).

#### Edit Spline
Al activar Edit Spline aparece un editor con nodos sobre la forma:

| Acción | Cómo |
| --- | --- |
| Añadir nodo | Clic sobre la línea |
| Mover nodo | Seleccionar y arrastrar (o escribir `Position` en el Element Inspector) |
| Eliminar nodo | Seleccionar y Suprimir |
| Tipo de ancla (Tangent Mode) | Al seleccionar un nodo: punto suave, punto simétrico o punto esquina (en 2023-24: recto, curvo o combinado) |
| Tangentes | Ajustar los manejadores según los ángulos |
| Sprite del tramo | `Sprite Variant`: elegir qué sprite del Angle Range se genera (deben estar añadidos en el profile) |
| Precisión | Activar **Snapping** para ajustar los puntos a la grid (curso 2023-24) |

![Edit Spline: nodo seleccionado con sus tangentes y el Element Inspector](img/13/edit-spline.jpg)

### Colliders en Sprite Shape
Los Sprite Shapes trabajan con dos colliders:
- **Edge Collider 2D**: una línea que sigue el borde.
- **Polygon Collider 2D**: un polígono cerrado que ocupa la forma.

Al añadir uno de ellos aparece una sección **Collider** en el Sprite Shape Controller:

| Opción | Qué hace |
| --- | --- |
| `Update Collider` | Actualiza el collider en tiempo real al editar la forma |
| `Offset` | Ajusta cuánto ocupa el collider sobre el sprite |
| `Detail` | Define más o menos polígonos |

![Sección Collider del Sprite Shape Controller](img/13/controller-collider.jpg)

### Crear los sprites
Antes de dibujar hay que definir:
- El **estilo artístico** (coherente con el resto de elementos: el Sprite Shape suele combinarse con otros sprites).
- Una **resolución como unidad base** (recomendación 2023-24: 1024x256 para el borde).
- **Cuántos sprites** se necesitan, y su pivote, lados y `Order in Layer`.

Se crean dos tipos de sprites:

| Sprite | Proporción | Uso |
| --- | --- | --- |
| Borde (Sides) | 3x1 o 4x1 (p. ej. 1024x256 px) | Se coloca en la superficie, siguiendo la curvatura |
| Relleno (Fill) | 1x1 (p. ej. 512x512 px) | Rellena todo el interior |

#### Sprite de relleno (1x1)
1. Crear un documento 1x1 teniendo en cuenta la resolución.
2. Dibujar la textura: debe encajar consigo misma y poder repetirse infinitamente; suavizar la repetición.
3. Hacer que los lados opuestos conecten: con el **Modo Envolvente** (Shift + W) en 2025-26, o en 2023-24 aplicando un desplazamiento en el eje Y, corrigiendo para que encaje, y luego en el eje X (ejemplo hecho en Affinity Designer 2).
4. Importar a Unity como sprite con **Wrap Mode `Repeat`** y asignarlo al Fill del profile (curso 2023-24).

#### Sprite de borde (3x1 o 4x1)
1. Crear el documento con la proporción elegida.
2. Marcar las piezas: dividir el lienzo en 3 partes con guías (reglas) simétricas.
3. Dibujar el sprite de forma normal, sin tener en cuenta las guías.
4. Hacer que las piezas sean tileables: usar el **pincel de clonación** (colocar el punto con Ctrl + clic y dibujar sobre la guía) o la herramienta *mirror* (ejemplo de 2023-24 hecho en Procreate).
5. Importar a Unity, configurar como sprite, ajustar los recortes en el Sprite Editor y asignarlo al profile (curso 2023-24).

## Ejemplo práctico: nivel de plataformas con Sprite Shapes (2021-22)
Proyecto `U5_SpriteShape`. Tiene dos escenas: `SampleScene` (pruebas de Sprite Shape con colliders) y `LevelTestSpriteShape` (un nivel por capas con terreno hecho con Sprite Shapes y un Player que corre y salta sobre él).

Los proyectos de 2023-24 y 2025-26 no tienen scripts para este tema: el de 2023-24 incluye las escenas de ejemplo del paquete *2D SpriteShape* (`1 Basics`, `2 Corners`, `3 Platformer`) y una `SampleScene` con dos Sprite Shapes `Grass and Rocks`; el de 2025-26 usa la demo del asset *Forest sprite pack* (`FOREST A`), con Sprite Shapes `Forest ground`, `Grass field`, `Liana`, `Shadow 1` y `needles`. Son contenido de terceros y no se documentan.

### Objetos de la escena
`LevelTestSpriteShape.unity`:
- **Player**: Animator, Rigidbody2D (`gravityScale = 4`), BoxCollider2D (material `Character`, friction 0, bounciness 0), PlayerRetroMovement (`playerSpeed = 8`, `jumpForce = 13.5`, `gravityMult = 10`, `groundCheck` → GroundCheck, `groundLayer` = Ground, `groundRad = 0.25`). Hijos: PlayerSprite (SpriteRenderer), Main Camera (la cámara sigue al Player por ser hija), GroundCheck (punto en los pies).
- **LevelAssets / DefaultLayer / Terrain** (layer `Ground`): Sprite Shapes `Ground00` (profile `SpriteShapeProfile_Grass_1`, **EdgeCollider2D**, collider `Offset = 0.2`, `Detail = 16`, `Update Collider` activo), `Flowers00` (`SpriteShapeProfile_Flowers_1`) y `Grass` (`SpriteShapeProfile_Grass_4`). Todos con `Pixel Per Unit` de relleno 412.9 y `Corner Threshold = 30`.
- **DefaultLayer**: decorado con SpriteRenderer (árboles, arbustos, piedras, luces, ruinas). `Ruins_Wall` es un prefab con PolygonCollider2D en layer `Ground`.
- **BackgroundLayer**: Sprite Shape `Back_Terrain` (`SpriteShapeProfile_Grass_2`, sin collider), fondos y ruinas.
- **ForegroundLayer**: Sprite Shape `Foreground_Grass` (`SpriteShapeProfile_Grass_3`, sin collider), la hierba que se dibuja delante del Player.
- **SkyLayer**: nubes (SpriteRenderer).
- **Character** (x7): personajes decorativos con SpriteRenderer.

`SampleScene.unity`: tres `Closed Sprite Shape` con `TestProfile` (uno con PolygonCollider2D y dos con EdgeCollider2D, `Offset` del collider entre 0.2 y 0.337; solo `Closed Sprite Shape (2)` está activo) y un `Circle` con Rigidbody2D y CircleCollider2D para probar la colisión.

### Construcción del Player
1. Rigidbody2D con `Gravity Scale = 4` y BoxCollider2D con un Physics Material 2D sin fricción (`Character`), para que no se quede pegado a las paredes.
2. Animator con `PlayerAnimation.controller` (estados `Player_Idle`, `Player_Jump`; parámetros `speedX`, `jump`, `grounded`, `jumpCount`, `attack`).
3. Hijo vacío **GroundCheck** en los pies, asignado al campo `groundCheck`.
4. El terreno con collider va en la layer **Ground**, que se elige en `groundLayer`.

### Scripts
#### `PlayerRetroMovement.cs`
Movimiento horizontal con velocidad del Rigidbody2D, giro del sprite, salto con doble salto y salto más alto si se mantiene el botón, comprobación de suelo con un círculo y envío de valores al Animator.

`Assets/Scripts/Player/PlayerRetroMovement.cs`

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerRetroMovement : MonoBehaviour
{
    private Rigidbody2D _rigidbody;
    private Animator _anim;

    [Header("Horizontal Movement")]
    public float playerSpeed;
    private bool _faceingRight = true;
    [Header("Vertical Movement")]
    public float jumpForce;
    public float gravityMult;
    private int jumpCount;
    private float _speedY;
    [Header("Collider")]
    public Transform groundCheck;
    public LayerMask groundLayer;
    public float groundRad;
    private bool isGrounded;

    //Inputs
    private float xAxis;
    private bool jumpButton, longJumpButton;

    private void Awake()
    {
        _rigidbody = GetComponent<Rigidbody2D>();
        _anim = GetComponent<Animator>();
    }

    private void Update()
    {
        GetInput();
        Jump();
        Direction();
        AnimationSetValue();
    }
    private void FixedUpdate()
    {
        Movmement();
    }
    private void GetInput()
    {
        xAxis = Input.GetAxisRaw("Horizontal");
        jumpButton = Input.GetButtonDown("Jump");
        longJumpButton = Input.GetButton("Jump");
    }
    //Movement---------------------------------
    private void Movmement()
    {
        _rigidbody.velocity = new Vector2(xAxis * playerSpeed, _rigidbody.velocity.y);
    }
    private void Direction()
    {
        if (xAxis < 0f && _faceingRight) Flip();
        else if (xAxis > 0f && !_faceingRight) Flip();
    }
    private void Flip()
    {
        _faceingRight = !_faceingRight;
        float localScaleX = transform.localScale.x;
        localScaleX = localScaleX * -1;
        transform.localScale = new Vector3(localScaleX, 1, 1);
    }
    //--------------------------------------------------------
    private void Jump()
    {
        if (jumpButton && GroundCheck() || jumpButton && jumpCount < 1)
        {
            _speedY = jumpForce;
            jumpCount++;
        }
        else if (!longJumpButton || jumpCount > 1) _speedY = _rigidbody.velocity.y;

        if (longJumpButton)
        {
            float gravity = Physics2D.gravity.y * _rigidbody.gravityScale;
            _speedY += gravity / jumpForce * Time.deltaTime * gravityMult;
        }

        if (GroundCheck()) jumpCount = 0;

        _rigidbody.velocity = new Vector2(_rigidbody.velocity.x, _speedY);
    }


    private bool GroundCheck()
    {
        return Physics2D.OverlapCircle(groundCheck.position, groundRad, groundLayer);
    }
    private void AnimationSetValue()
    {
        _anim.SetFloat("speedX", Mathf.Abs(_rigidbody.velocity.x));
        _anim.SetBool("jump", jumpButton);
        _anim.SetBool("grounded", GroundCheck());
        _anim.SetInteger("jumpCount", jumpCount);
    }
    private void OnDrawGizmosSelected()
    {
        Gizmos.color = Color.red;
        Gizmos.DrawWireSphere(groundCheck.position, groundRad);
    }
}
```

**Cómo funciona:**
- **`Awake`** guarda el Rigidbody2D y el Animator una sola vez.
- **`GetInput`** lee el Input Manager clásico: `GetAxisRaw("Horizontal")` (-1, 0 o 1, sin suavizado), `GetButtonDown("Jump")` (solo el frame en que se pulsa) y `GetButton("Jump")` (mientras se mantiene).
- **`Movmement`** (en `FixedUpdate`) fija la velocidad horizontal a `xAxis * playerSpeed` y conserva la vertical, que la controla la gravedad o el salto.
- **`Direction` / `Flip`**: si el jugador va en sentido contrario al que mira, invierte `localScale.x` y cambia `_faceingRight`. Al girar el padre también giran PlayerSprite y GroundCheck.
- **`GroundCheck`**: `Physics2D.OverlapCircle` busca un collider de la layer `groundLayer` en un círculo de radio `groundRad` alrededor de GroundCheck. Devuelve un `Collider2D` que se convierte a `bool` (true si toca suelo). Aquí es donde sirve el EdgeCollider2D del Sprite Shape `Ground00`, que está en la layer Ground.
- **`Jump`**:
  - Si se pulsa salto y está en el suelo, o se pulsa y `jumpCount < 1`, la velocidad vertical pasa a `jumpForce` y suma un salto. Así se puede saltar una vez más en el aire (doble salto).
  - Si no se mantiene el botón (o ya se han gastado los saltos), `_speedY` toma la velocidad vertical actual: el Rigidbody cae con normalidad.
  - Mientras se **mantiene** el botón, `_speedY` se reduce poco a poco con `gravity / jumpForce * Time.deltaTime * gravityMult`. Como `gravity` es negativa, el ascenso se frena de forma suave: cuanto más tiempo se mantiene, más largo es el salto.
  - Al tocar suelo, `jumpCount` vuelve a 0, y al final se aplica `_speedY` al Rigidbody2D.
- **`AnimationSetValue`** pasa al Animator `speedX` (valor absoluto de la velocidad horizontal), `jump`, `grounded` y `jumpCount`.
- **`OnDrawGizmosSelected`** dibuja en la Scene, con el Player seleccionado, un círculo rojo que muestra la zona de detección de suelo.

> [!NOTE] Ampliación
> `Jump()` cambia `velocity` desde `Update`, mientras que el movimiento horizontal se hace en `FixedUpdate`. Funciona porque cada uno toca un eje distinto, pero lo habitual es leer el input en `Update` y aplicar toda la física en `FixedUpdate`. Los campos `isGrounded` y `attack` (del Animator) no se usan. En Unity 6, `Rigidbody2D.velocity` se llama `linearVelocity`.

### Cómo funciona
```mermaid
sequenceDiagram
    participant U as Update
    participant F as FixedUpdate
    participant RB as Rigidbody2D
    participant A as Animator
    U->>U: GetInput() (eje Horizontal, Jump)
    U->>RB: Jump(): velocity.y = _speedY (GroundCheck con OverlapCircle sobre layer Ground)
    U->>U: Direction() / Flip()
    U->>A: AnimationSetValue()
    F->>RB: Movmement(): velocity.x = xAxis * playerSpeed
```

El terreno no necesita código: el Sprite Shape Controller genera la geometría y, con `Update Collider` activado, recalcula el EdgeCollider2D cada vez que se edita la spline. El Player solo necesita que ese collider esté en la layer `Ground`.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Sprite Shape | Sprite que genera su geometría a partir de una curva y adapta los sprites asignados |
| Sprite Shape Profile | Asset que define qué sprites usa un Sprite Shape y cómo los coloca |
| Fill | Sprite tileable que rellena el interior de la forma |
| Sides | Sprites de borde divididos en 3 piezas (inicio, centro, final) |
| Angle Range | Rango de orientaciones del borde que usa un conjunto de sprites; `Order` decide cuál queda encima |
| Corners | Sprites de esquina tomados de un tileset, para formas rectas |
| Sprite Shape Controller | Componente con el profile, la spline (Edit Spline) y las opciones de geometría, relleno y collider |
| Sprite Shape Renderer | Equivalente al Sprite Renderer: color, Sorting Layer y Order in Layer |
| Edit Spline | Editor de nodos y tangentes de la forma |
| Tileable | Sprite cuyos lados opuestos encajan y puede repetirse sin cortes |
