# 17 · Mecánicas: movimiento del jugador

> **Fuentes:** presentaciones `U06_Mecánicas/2025-26_Unidad 6_ Mecánicas - Player.pptx`, `U06_Mecánicas/2025-26_Unidad 6_ PlayerMovement.pptx` (= `U08_Mecánicas/2022-23_U8_PlayerMovement`) · proyecto base `U06_Mecánicas/2025-26_U6_Mechanics_v2` · Unity 6000.2.10f1
> **Versiones:** base 2025-26 (`2025-26_U6_Mechanics_v2`: es el código que explica la presentación de 2025-26, el más completo y ordenado, API de Unity 6 `linearVelocity`) · añadido de 2022-23: presentación «PlayerMovement» (fórmulas, fase sin Rigidbody), `SimplePlayerMovement`/`PlayerMovement` con `Clamp` y `Flip()`, doble salto, liana y gancho (`Mechanics_All`) · 2023-24: `SimpleMovement`, `GridMovement`, `ForcesMovement`, gravedad propia con `gravityScale = 0` · 2024-25: dash y salto en pared (`U6_Mechanics - WallJump`), comentarios con las cuatro formas de aplicar el movimiento (`_v3`) · 2021-22: `BasicMovement`/`AdvancedMovement` (física en `FixedUpdate`) · 2024-25 `_v4` y `2025-26_U6_Mechanics`: mismo `PlayerMovement`/elementos que la base con cambios menores · `2024-25_Mechanics_All`: copia de `2022-23_Mechanics_All` (solo cambia la codificación de los comentarios)
> **Anterior:** [16 · Físicas 2D: Rigidbody y colisiones](16-fisicas-2d.md) · **Siguiente:** [18 · IA de enemigo](18-ia-enemigo.md)

## Objetivos
- Programar el movimiento completo de un personaje de plataformas 2D en un único script: inputs, eje horizontal, eje vertical y detección de colisiones.
- Aplicar aceleración y deceleración con `Mathf.MoveTowards` (o `Mathf.Clamp`) y `Time.deltaTime`.
- Implementar gravedad propia, salto, salto mantenido y doble salto.
- Detectar el suelo con `Physics2D.OverlapCircle` y las paredes con `Physics2D.Raycast`, y depurarlos con Gizmos y `Debug.DrawRay`.
- Conectar mecánicas del entorno (plataformas, peligros, coleccionables) con el player mediante funciones públicas de `PlayerMovement` y `PlayerStats`.
- Conocer variantes del movimiento: por Transform, por fuerzas, por casillas, dash, salto en pared, liana y gancho.

## Teoría

### El planteamiento: un plataformas tipo Super Mario
El movimiento de la unidad está basado en un plataformas 2D, tomando como referencia *Super Mario Bros.* La presentación de 2022-23 (reutilizada en 2025-26) lo explica en dos fases: primero **sin Rigidbody 2D**, programando las físicas a mano sobre el Transform, y después **con Rigidbody 2D**, dejando parte de las físicas al componente. Ambas formas son correctas.

Elementos que hay que resolver para que funcione:
- Entrada de controles.
- Movimiento horizontal.
- Movimiento vertical: gravedad, salto y **salto mantenido** (el jugador llega más alto si mantiene pulsado el botón).
- Detección de suelo (y, en la versión de 2025-26, de paredes).

Antes de empezar, la presentación recuerda lo que hace falta del tema de programación ([05 · Programación básica](05-programacion-basica.md)): tipos de variables, nombres en CamelCase, funciones bien cerradas, condicionales, inputs y el ciclo de frames (`Start`, `Update`…).

### Un script dividido en sistemas
Todo se gestiona desde un único MonoBehaviour (`PlayerMovement`) dividido en sistemas (curso 2025-26):

| Sistema | Qué hace |
| --- | --- |
| Referencias y variables | `Rigidbody2D` para aplicar el movimiento y el Transform del sprite para girar al personaje |
| Lectura de inputs | `UpdateInputs()` guarda el valor de los inputs en variables |
| Movimiento horizontal | `UpdateHorizontalVelocity()` + `UpdateDirection()` |
| Movimiento vertical | `UpdateVerticalVelocity()` = `GravityBehaviour()` + `JumpBehaviour()` |
| Detección de colisiones | `GroundCheck()` (OverlapCircle) y `WallCheck()` (Raycast) |

Cada sistema calcula datos que luego se aplican al Rigidbody2D. Agrupar cada comportamiento en su función permite **decidir el orden de ejecución** en `Update`: inputs → colisiones → movimiento.

```mermaid
flowchart LR
    A[UpdateInputs] --> B[GroundCheck]
    B --> C[WallCheck]
    C --> D[UpdateMovement]
    D --> E[UpdateHorizontalVelocity]
    D --> F[UpdateVerticalVelocity]
    E --> G["totalVelocity = hVelocity + vVelocity"]
    F --> G
    G --> H["rb.linearVelocity = totalVelocity"]
```

### Inputs
La primera función solo guarda los inputs en variables (en 2022-23 se llama `InputManager`/`GetInputs`; la presentación insiste en elegir un nombre que defina bien la función). Así se separa la **lectura del input** de la **lógica del movimiento**:
- **Eje X**: un `float` con `Input.GetAxisRaw("Horizontal")`, que da -1, 0 o 1.
- **Botón de salto**: dos booleanas, una instantánea (`GetButtonDown("Jump")`) y otra para mantener pulsado (`GetButton("Jump")`).

### Movimiento: calcular una velocidad, no mover el Transform
Hasta ahora, en clase, se movía un objeto sumando a su posición una dirección por una velocidad y por `Time.deltaTime`. En este script **no se mueve directamente el Transform: se calcula una velocidad**. La función de movimiento se divide en tres partes: (parar el movimiento si hace falta), calcular la velocidad horizontal y vertical, y aplicarla.

Con la velocidad total calculada hay varias formas de usarla (2025-26, diapositiva 18; los comentarios de `2024-25_U6_Mechanics_v3` añaden una más):

| Forma | Código | Comentario del curso |
| --- | --- | --- |
| Transform | `transform.position += totalVelocity * Time.deltaTime;` | Sin físicas: hay que calcularlas a mano |
| Transform a través del Rigidbody | `rb.transform.position += totalVelocity * Time.deltaTime;` | Pasa por las físicas |
| Fuerzas | `rb.AddForce(totalVelocity, ForceMode2D.Force);` / `ForceMode2D.Impulse` | Se delega el cálculo al Rigidbody (fuerza suavizada / instantánea) |
| Velocidad | `rb.linearVelocity = totalVelocity;` | Modifica directamente la velocidad: es la que usa el proyecto |

### Eje horizontal: aceleración y deceleración
La presentación de 2022-23 parte de la fórmula de la velocidad con aceleración:

> Velocidad final = Velocidad inicial + Aceleración × Tiempo → `xSpeed = xSpeed + playerAcceleration * Time.deltaTime;`

Para llevarla al juego hay que:
- **Multiplicar por el input**: decide si la velocidad es positiva o negativa (derecha o izquierda).
- **Limitar la velocidad** con `Mathf.Clamp()`.
- **Añadir condiciones**: al pulsar se aplica aceleración; al soltar, deceleración con `Mathf.MoveTowards()` para llevar el valor hacia 0.

En 2025-26 las dos cosas se resuelven solo con `Mathf.MoveTowards()`, que **modifica un valor de forma progresiva, de A a B con cierta rapidez**: al pulsar lleva `horizontalSpeed` hacia `movementSpeed * input` (ya no hace falta `Clamp`, porque nunca pasa del objetivo) y al soltar lo lleva hacia 0. Además, si se detecta una pared, la velocidad horizontal se pone a 0.

**Dirección y giro.** `faceDirection` indica hacia dónde mira el jugador (1 derecha, -1 izquierda). Según el input cambia la dirección y se invierte la escala X del sprite. Es importante guardarla porque **se usa para lanzar el rayo de detección de paredes**. En 2022-23 el giro se hacía con dos funciones: `Direction()` (configura la dirección) y `Flip()` (gira el sprite multiplicando `localScale.x` por -1).

### Eje vertical: gravedad, salto y salto mantenido
La velocidad vertical se calcula a mano: `verticalSpeed` guarda la velocidad actual, `gravityForce` simula la gravedad y `jumpForce` define la fuerza del salto. Esto da **más control que la gravedad automática del Rigidbody** (en el proyecto el Rigidbody2D tiene `Gravity Scale = 0`).
- **Gravedad**: si el jugador está en el suelo y no sube, la velocidad vertical la gestiona el Rigidbody y se reinician los saltos. Si no, se suma la gravedad cada frame.
- **Salto mantenido**: mientras se mantiene el botón y el jugador sube, la gravedad **se divide** entre `jumpMultiplier`, así llega más alto.
- **Salto**: es la función más simple: si se detecta suelo y se pulsa el botón, se salta. Para el **doble salto** basta un contador (`currentNumberOfJumps`) y la condición de no superar `maxJumps`.
- **Límite de velocidad**: `Mathf.Clamp` sobre `verticalSpeed` evita caer tan rápido que se atraviese el suelo.

### Detección de colisiones con Physics2D
Además del Rigidbody, se usan físicas personalizadas con `Physics2D`, que dan más control:

| Función | Uso en el player | Necesita |
| --- | --- | --- |
| `Physics2D.OverlapCircle` | Suelo: crea un círculo y detecta lo que haya dentro | Un punto (`groundCheck`), un radio y un filtro de layers (`groundLayer`) |
| `Physics2D.Raycast` | Pared: lanza un rayo y detecta una colisión | Un origen, una dirección y distancia, y una layer para filtrar |

El origen del rayo de pared depende de si el jugador está en el suelo o saltando, para que en el suelo **no se solape con él**. Para verlos en la escena se usan `Debug.DrawRay` (el rayo) y `OnDrawGizmos` con `Gizmos.DrawWireSphere` (el círculo).

## Ejemplo práctico: U6_Mechanics_v2 (2025-26)

### Objetos de la escena
El proyecto tiene tres escenas de prueba (`U6_Platforms`, `U6_Hazards`, `U6_InteractiveElements`) más `SampleScene`. Todo el terreno usa SpriteShape con PolygonCollider2D en la layer **Ground**.
- **Player** (tag Player): Rigidbody2D (Gravity Scale = 0), CapsuleCollider2D, `PlayerMovement`, `PlayerStats` (maxHealth = 100). Hijos `player_sprite` (sprites, es lo que se gira) y `GroundCheck` (punto de los pies).
- **Terreno** (`Basic-grid`, layer Ground): SpriteShapeController + PolygonCollider2D.
- **MovingPlatformSystem**: `MovingPlatformSystem` (platformSpeed = 3, stopTime = 1), hijos PointA, PointB y `SimplePlatform_3x1` (layer Ground, BoxCollider2D, `SetParentPlatform`).
- **ActivationMovingPlatformSystem** + **Activator**: como la anterior, pero no se mueve hasta que el `Activator` (`ActivatePlatforms`, requiredKeys = 3, trigger) la activa.
- **BouncePlatform** (layer Ground): BoxCollider2D, `BouncePlatform` (bounceForce = 20).
- **FallingPlatform** (layer Ground): BoxCollider2D, `FallingPlatform` (vibrationAmplitude = 0.2, vibrationFrecuency = 80, vibrationDuration = 0.5, fallingSpeed = -6, fallingTime = 5), `SetParentPlatform`.
- **SlipperySurface** (layer Ground): SpriteShape, `SlipperySurface` (slipperyAcceleration = 20, slipperyDeceleration = 10).
- **PlatformBreak**: `Main` con `BreakPlatform` y tres partes con Rigidbody2D Kinematic.
- **Spike** / **TallSpikes**: PolygonCollider2D, `DamageCollision` (damage = 10).
- **Lava - Damage**: BoxCollider2D (Is Trigger), `DamageZone` (damage = 1000).
- **ProgressiveDamageTrigger**: BoxCollider2D (Is Trigger), `ProgressiveDamageTrigger` (damage = 5, damageDelay = 1).
- **FallingSpikeSystem**: BoxCollider2D (Is Trigger, zona de aviso), `FallingSpikeSystem` (fallingSpeed = 3, fallingTime = 5, vibración 0.2 / 80 / 0.2) y un `Spike` hijo.
- **SmashingStoneSystem**: `SmashingStoneSystem` (smashingSpeed = 10, returningSpeed = 2, startMovingTime = 1), PointA, PointB y `SmashingStone` con `DamageCollision` (damage = 1000).
- **MechanicalSpikesSystem**: `MechanicalSpikeSystem` con cinco `TallSpikes`, PointA y PointB.
- **Coin - 1 / 3 / 5**: CircleCollider2D (Is Trigger), `Coin` (value = 1, 3, 5).
- **Key**: CircleCollider2D (Is Trigger), `Key`. **Door**: BoxCollider2D (Is Trigger), `Door` (doorObj = Door_obj, requiredKeys = 2).
- **Heal**: CircleCollider2D (Is Trigger), `ApplyHeal` (healValue = 25). **Checkpoint**: BoxCollider2D (Is Trigger), `Checkpoint`.
- **OnCollisionTest** / **OnTriggerTest**: `Collision2DDebugger` / `Trigger2DDebugger` para ver los mensajes de colisión.
- **Cámara** (`U6_InteractiveElements`): Main Camera con CinemachineBrain y una CinemachineCamera con CinemachinePositionComposer.

### Construcción del Player
1. Objeto `Player` con tag **Player** (todas las mecánicas lo filtran por tag).
2. **Rigidbody2D** con `Gravity Scale = 0`: la gravedad la calcula el script.
3. **CapsuleCollider2D**.
4. Hijo `player_sprite` con los SpriteRenderer: el script le cambia la escala X para girarlo, sin tocar el objeto raíz.
5. Hijo vacío `GroundCheck` en los pies.
6. `PlayerMovement` con: `rb` = el propio Player, `playerSpriteTranform` = player_sprite, `movementSpeed = 6`, `acceleration = 50`, `deceleration = 25`, `gravityForce = -30`, `jumpForce = 13`, `jumpMultiplier = 1.6`, `maxJumps = 2`, `groundCheck` = GroundCheck, `groundLayer` = Ground, `groundCheckRadius = 0.45`, `wallRayDistance = 0.6`.
7. `PlayerStats` con `maxHealth = 100`.

### Scripts

#### `PlayerMovement.cs`
Movimiento completo del jugador: lectura de inputs, aceleración horizontal, gravedad propia, salto mantenido, doble salto y detección de suelo y pared. Además ofrece funciones públicas para que otras mecánicas modifiquen el movimiento. Ruta: `U06_Mecánicas/2025-26_U6_Mechanics_v2/Assets/Scripts/Player/PlayerMovement.cs` (214 líneas, se muestra por partes).

**Atributos.** Agrupados con `[Header]` por sistema. Las velocidades actuales (`horizontalSpeed`, `verticalSpeed`) y los vectores resultado (`hVelocity`, `vVelocity`) son privados; lo configurable es público.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerMovement : MonoBehaviour
{
    //PlayerAnimation;
    public Rigidbody2D rb;

    public Transform playerSpriteTranform;

    //Movement Settings
    [Header("Horizontal Movement Settings")]
    public float movementSpeed;
    public float acceleration;
    public float deceleration;

    private float actualAcceleration;
    private float actualDeceleration;

    private float horizontalSpeed;
    private int faceDirection = 1;

    [Header("Horizontal Velocity")]
    private Vector3 hVelocity;

    //Vertical Settings
    [Header("Vertical Movement Settings")]
    public float gravityForce;
    private float verticalSpeed;
    [Header("Jump Settings")]
    public float jumpForce;
    public float jumpMultiplier = 1.6f;
    public int maxJumps = 2;
    private int currentNumberOfJumps;
    [Header("Vertical Velocity")]
    private Vector3 vVelocity;

    //Collision
    [Header("Collision Settings")]
    [Header("Ground Settings")]
    public Transform groundCheck;
    public LayerMask groundLayer;
    public float groundCheckRadius = 0.2f;
    public bool isGrounded; //Puede estar en privado
    [Header("Wall Settings")]
    public float wallRayDistance = 0.6f;
    public float wallRayHeight = 1;
    public bool isWallCollision;


    //Input Settings
    [Header("Inputs Settings")]
    private float horizontalAxisInput;
    private bool jumpInput;
    private bool longJumpInput;
```

- `acceleration`/`deceleration` son los valores por defecto; `actualAcceleration`/`actualDeceleration` son los que se usan de verdad, para que una superficie pueda cambiarlos y luego restaurarlos.
- `faceDirection` empieza en 1 (mirando a la derecha).
- `isGrounded` e `isWallCollision` son públicos solo para verlos en el Inspector («Puede estar en privado»).

**Ciclo y movimiento.**

```csharp
    //Start
    private void Start()
    {
        //Secci�n de "GetComponents" primero --> Se podr�a hacer en el Awake()
        SetDefautlAcceleration();
    }

    private void Update()
    {
        //Inputs
        UpdateInputs();

        //Physics
        GroundCheck();
        WallCheck();

        //Movement
        UpdateMovement();

        //Animations
    }

    private void UpdateInputs()
    {
        horizontalAxisInput = Input.GetAxisRaw("Horizontal");
        jumpInput = Input.GetButtonDown("Jump");
        longJumpInput = Input.GetButton("Jump");
    }
    //Movimiento ---------------
    private void UpdateMovement()
    {
        // Calcular velocidad
        UpdateHorizontalVelocity();
        UpdateVerticalVelocity();
        Vector3 totalVelocity = hVelocity + vVelocity;

        // Aplicar movimiento:
        rb.linearVelocity = totalVelocity;
    }
```

- `Start` copia la aceleración por defecto en las variables actuales.
- `Update` fija el orden: primero se leen los inputs, luego se comprueban las colisiones (para que el movimiento use datos de este frame) y por último se calcula y aplica el movimiento.
- `UpdateMovement` suma los dos vectores (`Vector3.right * horizontalSpeed` y `Vector3.up * verticalSpeed`) y asigna el resultado a `rb.linearVelocity`. El Rigidbody se encarga de mover al player y de resolver las colisiones.

**Eje horizontal.**

```csharp
    //Movimiento Horizontal ---------------
    private void UpdateHorizontalVelocity()
    {

        if (horizontalAxisInput != 0)
        {
            UpdateDirection();

            //Acelerar
            horizontalSpeed = Mathf.MoveTowards(horizontalSpeed, movementSpeed * horizontalAxisInput, actualAcceleration * Time.deltaTime);
        }
        else
        {
            //Decelerar
            horizontalSpeed = Mathf.MoveTowards(horizontalSpeed, 0, actualDeceleration * Time.deltaTime);
        }

        // speed = 0 al detectar pared
        if (isWallCollision)
        {
            horizontalSpeed = 0;
        }

        //Aplico velocidad en el vector
        hVelocity = Vector3.right * horizontalSpeed;
    }
    public void SetDefautlAcceleration()
    {
        actualAcceleration = acceleration;
        actualDeceleration = deceleration;
    }

    private void UpdateDirection()
    {
        //Calcular direcci�n
        if (horizontalAxisInput > 0) faceDirection = 1;
        else if (horizontalAxisInput < 0) faceDirection = -1;

        //Aplicar faceDirection
        float value = Mathf.Abs(playerSpriteTranform.localScale.x);
        playerSpriteTranform.localScale = new Vector3(faceDirection, 1, 1) * value;
    }
```

- Con input, `Mathf.MoveTowards(actual, objetivo, paso)` acerca `horizontalSpeed` a `movementSpeed * horizontalAxisInput` como mucho `actualAcceleration * Time.deltaTime` por frame: la velocidad sube de forma progresiva y nunca supera el máximo.
- Sin input, el objetivo es 0 y el paso usa `actualDeceleration`: el personaje frena poco a poco.
- Si `WallCheck()` detectó pared, la velocidad se anula: así el player no se queda pegado empujando la pared.
- `UpdateDirection()` guarda la dirección y la aplica a la escala del sprite. Usa `Mathf.Abs(localScale.x)` para conservar el tamaño del sprite y solo cambiar el signo.

**Eje vertical.**

```csharp
    //Movimiento Vertical ---------------
    private void UpdateVerticalVelocity()
    {
        GravityBehaviour();
        JumpBehaviour();

        //Límite de velocidad de caída
        verticalSpeed = Mathf.Clamp(verticalSpeed, gravityForce, 100);

        //Aplico velocidad en el vector
        vVelocity = Vector3.up * verticalSpeed;
    }
    private void GravityBehaviour()
    {
        if (isGrounded && verticalSpeed < 0.1f)
        {
            verticalSpeed = rb.linearVelocity.y;
            currentNumberOfJumps = 0;
        }
        else
        {
            if (longJumpInput && verticalSpeed > 0 && currentNumberOfJumps <= 1)
            {
                verticalSpeed += gravityForce / jumpMultiplier * Time.deltaTime;
            }
            else
            {
                verticalSpeed += gravityForce * Time.deltaTime;
            }
        }
    }
    private void JumpBehaviour()
    {
        if (jumpInput && (isGrounded || currentNumberOfJumps < maxJumps))
        {
            currentNumberOfJumps++;
            verticalSpeed = jumpForce;
        }
    }
```

- `GravityBehaviour()`: en el suelo y sin subir (`verticalSpeed < 0.1f`), la velocidad vertical se toma del Rigidbody (que ya está parado por la colisión) y se reinician los saltos. En el aire se suma `gravityForce * Time.deltaTime` (un valor negativo, -30). Si se mantiene el botón, se sube y es el primer salto (`currentNumberOfJumps <= 1`), la gravedad se divide entre `jumpMultiplier` (1.6): el salto es más largo.
- `JumpBehaviour()`: al pulsar el botón, si hay suelo o quedan saltos (`currentNumberOfJumps < maxJumps`), se suma un salto y la velocidad vertical pasa a ser `jumpForce`. Con `maxJumps = 2` hay doble salto.
- `Mathf.Clamp(verticalSpeed, gravityForce, 100)`: la caída no puede ser más rápida que `gravityForce` (-30).

**Funciones para otras mecánicas.**

```csharp
    // Other Mechanics ----------------------------------------
    // Bounce Jump
    public void ApplyBounceForce(float bounceForce)
    {
        verticalSpeed = bounceForce;
    }

    // Change acceleration - SlipperySurface
    public void SetNewAcceleration(float newAccelerationm,float newDeceleration)
    {
        actualAcceleration = newAccelerationm;
        actualDeceleration = newDeceleration;
    }
```

`BouncePlatform` llama a `ApplyBounceForce` (un «salto» con otra fuerza) y `SlipperySurface` llama a `SetNewAcceleration` y luego a `SetDefautlAcceleration` (así se llama en el código). En 2024-25 `ApplyBounceForce` también hacía `currentNumberOfJumps++`, así que el rebote gastaba un salto.

**Colisiones.**

```csharp
    // Colision ---------------
    private void GroundCheck()
    {
        isGrounded = Physics2D.OverlapCircle(groundCheck.position, groundCheckRadius, groundLayer);
    }
    private void WallCheck()
    {
        Vector3 origin;
        Vector3 direction = Vector3.right * faceDirection;

        if (isGrounded) origin = transform.position + Vector3.up * wallRayHeight;
        else origin = transform.position + Vector3.up * 0.1f;

        isWallCollision = Physics2D.Raycast(origin, direction, wallRayDistance, groundLayer);
        Debug.DrawRay(origin, direction * wallRayDistance, Color.magenta);
    }
    private void OnDrawGizmos()
    {
        Gizmos.color = Color.magenta;
        Gizmos.DrawWireSphere(groundCheck.position, groundCheckRadius);
    }
}
```

- `GroundCheck()`: `OverlapCircle` devuelve el primer collider de la layer Ground dentro del círculo; al asignarlo a un `bool` vale `true` si hay alguno.
- `WallCheck()`: lanza un rayo de `wallRayDistance` hacia `faceDirection`. En el suelo el origen sube `wallRayHeight` (1) para no chocar con el propio suelo; en el aire está casi a la altura de los pies (`0.1f`).
- `Debug.DrawRay` y `OnDrawGizmos` dibujan el rayo y el círculo en la vista Scene.

> [!TIP] Alternativa (2022-23): la primera fase, sin Rigidbody
> `SimplePlayerMovement` (`U08_Mecánicas/2022-23_U8_Mecanicas/Assets/Script/Player/_Testing/`) mueve el Transform y lo calcula todo a mano: la gravedad es un campo público y, en el suelo, la velocidad vertical se pone a 0 porque no hay física que pare la caída.
> ```csharp
>     private void Movement()//Ejecuta movimiento vertical y horizontal y se aplican al transform
>     {
>         HorizontalMovement();//Calcula xSpeed
>         VerticalMovement();//Calcula ySpeed
>
>         //transform.position = transform.position + new Vector3(xSpeed, 0) * Time.deltaTime;
>         transform.position += new Vector3(xSpeed, ySpeed) * Time.deltaTime;
>     }
> ```
> ```csharp
>     private void VerticalMovement()//Calcula la velocidad vertical
>     {
>         //if(isGrounded == true && enemyJumpInput == true)
>         // isGrounded == false es lo mismo que "!isGrounded"
>         // En una condicion siempre usar ==
>         if (isGrounded && jumpButton)
>         {
>             ySpeed = jumpForce;
>         }
>         else if (longJumpButton && ySpeed > 0 && !isGrounded)
>         {
>             ySpeed += gravity / longJumpMult * Time.deltaTime;
>         }
>         else if (isGrounded && ySpeed < jumpForce) //Si toco el suelo y no aplico fuerza de salto la velocidad será 0
>         {
>             ySpeed = 0;
>         }
>         else if (!isGrounded)
>         {
>             ySpeed += gravity * Time.deltaTime;
>             ySpeed = Mathf.Clamp(ySpeed, -yMaxSpeed, yMaxSpeed);
>         }
>     }
> ```

> [!TIP] Alternativa (2022-23): aceleración con `Clamp` y `Flip()`, y gravedad del Rigidbody
> El `PlayerMovement` de `2022-23_U8_Mecanicas` es la segunda fase de la presentación de 2022-23. Acelera sumando y limita con `Mathf.Clamp`, gira con `Direction()`/`Flip()` y deja la gravedad al Rigidbody (`ySpeed = rb.velocity.y`). Solo calcula a mano el salto mantenido, adaptado a la gravedad del motor (`Physics2D.gravity.y * rb.gravityScale`):
> ```csharp
>     private void HorizontalMovement()//Calcula la velocidad horizontal
>     {
>         //horizontalInput era xAxis
>         //if(horizontalInput > 0 || horizontalInput < 0)
>         if (Mathf.Abs(horizontalInput) > 0) //Cuando pulsamos el botón de dirección -->Acelera
>         {
>             Direction();
>
>             //xSpeed = xSpeed + horizontalInput * playerAcceleration * Time.deltaTime;
>             xSpeed += horizontalInput * playerAcceleration * Time.deltaTime;
>             //Limitar velocidad
>             xSpeed = Mathf.Clamp(xSpeed, -xMaxSpeed, xMaxSpeed);//Limita velocidad entre dos valores
>         }
>         else//Decelera
>         {
>             //xSpeed = 0;
>             //Matfh.MoveTowards dirige el valor xSpeed hacia 0 dependiendo de playerDeceleration * Time.deltaTime
>             xSpeed = Mathf.MoveTowards(xSpeed, 0, playerDeceleration * Time.deltaTime);
>         }
>     }
>     private void Direction()
>     {
>         //Asigno valor positivo o negativo al player direction cuando pulso el botón
>         //Para saber cual es la dirección que sigue
>         playerDirection = horizontalInput;
>
>         if (facingRight && playerDirection < 0)//Miro derecha y pulso negativo (izquierda) --> giro
>         {
>             Flip();
>         }
>         if (!facingRight && playerDirection > 0)//No iro derecha y pulso positivo (derecha) --> giro
>         {
>             Flip();
>         }
>     }
>     private void Flip()//Cada vez que se llama esta función cambia la orientación del player
>     {
>         facingRight = !facingRight; //Invertir valor de bool. Miro derecha = no miro derecha y viceversa
>         Vector3 playerScale = transform.localScale; //Guardo vector localScale para reducir la siguiente línea
>         transform.localScale = new Vector3(playerScale.x * -1, playerScale.y, playerScale.z);
>
>         //Si no reduzco quedaría así
>         //transform.localScale = new Vector3(transform.localScale.x, transform.localScale.y, transform.localScale.z);
>     }
>     //-----------------------------
>     private void VerticalMovement()//Calcula la velocidad vertical
>     {
>         //if(isGrounded == true && enemyJumpInput == true)
>         // isGrounded == false es lo mismo que "!isGrounded"
>         // En una condicion siempre usar ==
>         if (isGrounded && jumpButton)
>         {
>             ySpeed = jumpForce;
>             //rb.AddForce();
>         }
>         else if (longJumpButton && ySpeed > 0 && !isGrounded)
>         {
>             //Operación propia y debemos adaptarla al rigidbody
>             //Para ello multiplicamos la gravedad por la gravityScale al igual que el rigidbody
>             ySpeed += gravity * rb.gravityScale / longJumpMult * Time.deltaTime;
>
>             //ySpeed += rb.velocity.y / longJumpMult;
>         }
>         else if (isGrounded && ySpeed < jumpForce || !isGrounded) //Si toco el suelo y no aplico fuerza de salto la velocidad será 0
>         {
>             ySpeed = rb.velocity.y;
>         }
>
>         ySpeed = Mathf.Clamp(ySpeed, -yMaxSpeed, yMaxSpeed);
>     }
> ```
> En 2023-24 (`2023-24_U8_Mechanics`) se pasa a la gravedad propia de la base: en `Start` se guarda `gravity = Physics2D.gravity.y * rb.gravityScale;` y después se pone `rb.gravityScale = 0;`.

> [!TIP] Alternativa (2021-22): física en `FixedUpdate`
> `BasicMovement` y `AdvancedMovement` (`U06_Mecánicas/2021-22_U6_GameplayM/Assets/Scripts/Player/`) leen el input y saltan en `Update`, pero aplican la velocidad horizontal en `FixedUpdate`. `BasicMovement` mueve a velocidad constante (`xSpeed = xAxis * playerSpeed`) y salta con `_rigidbody.AddForce(Vector2.up * jumpForce, ForceMode2D.Impulse)`. `AdvancedMovement` añade aceleración y doble salto (`jumpCount < 2`). Ambos obtienen el Rigidbody con `GetComponent` en `Awake`. `2022-23_U8_Mechanics` sigue el mismo esquema y ya incluye el rayo de pared (`StopMovement()`) con el origen a distinta altura según haya suelo, que es el que hereda la base.

#### Mecánicas extra del player: dash y salto en pared (2024-25)
Solo en `U06_Mecánicas/2024-25_U6_Mechanics - WallJump/Assets/Scripts/Player/PlayerMovement.cs`, que parte del mismo script que la base (el dash ya aparece en `_v3`). Valores del Player: `dashForce = 50`, `dashTime = 0.1`, `dashCoolDownTime = 1`, `wallGravityForce = -2`, `wallJumpVelocity = (8, 10)`. El player tiene un TrailRenderer hijo para dejar estela.

**Dash.** Con la tecla K, si está disponible, se activa `isDashing`. Después de cada dash hay un tiempo de recarga:

```csharp
    private void UpdateInputs()
    {
        horizontalAxisInput = Input.GetAxisRaw("Horizontal");
        jumpInput = Input.GetButtonDown("Jump");
        longJumpInput = Input.GetButton("Jump");

        if (canDoDash)
        {
            dashInput = Input.GetKeyDown(KeyCode.K);
            if (dashInput)
            {
                isDashing = true;
            }
        }
        else
        {
            dashCoolDownTimeCount += Time.deltaTime;

            if(dashCoolDownTimeCount > dashCoolDownTime)
            {
                dashCoolDownTimeCount = 0;
                canDoDash = true;
            }
        }
    }
```

```csharp
    private void DashBehaviour()
    {
        //Se aplica la fuerza a la velocidad horizontal
        horizontalSpeed = dashForce * faceDirection;

        dashTimeCount += Time.deltaTime;
        //1 - El dash se para por tiempo
        //2 - El dash se para al tocar una pared
        if (dashTimeCount > dashTime || isWallCollision)
        {
            horizontalSpeed = movementSpeed;
            isDashing = false;
            canDoDash = false;
            dashTimeCount = 0;
        }
    }
```

Durante el dash, `UpdateHorizontalVelocity()` llama a `DashBehaviour()` en lugar de acelerar, y `UpdateMovement()` no calcula la vertical (`if(!isDashing) UpdateVerticalVelocity();`): el player avanza en horizontal sin caer. El dash termina por tiempo o al chocar con una pared.

**Salto en pared.** El player se «pega» a la pared cuando el rayo detecta pared y un segundo rayo corto hacia abajo no detecta suelo. Pegado, cae despacio (`wallGravityForce`) y, al saltar, sale con `wallJumpVelocity`:

```csharp
    private void GravityBehaviour()
    {
        if (isWallGlued)
        {
            verticalSpeed += wallGravityForce * Time.deltaTime;
            return;
        }

        if (isGrounded && verticalSpeed < 0.1f)
        {
            verticalSpeed = rb.velocity.y;
            currentNumberOfJumps = 0;
        }
        else
        {
            if (longJumpInput && verticalSpeed > 0 && currentNumberOfJumps <=1) //"LongJump" --> Aplicado solo cuando sube y en el primer salto"
            {
                verticalSpeed += gravityForce / jumpMultiplier * Time.deltaTime;
            }
            else
            {
                verticalSpeed += gravityForce * Time.deltaTime;
            }
        }
    }
    private void JumpBehaviour()
    {
        if(isWallGlued && jumpInput)
        {
            currentNumberOfJumps++;
            UpdateDirection();
            horizontalSpeed = wallJumpVelocity.x * faceDirection;
            verticalSpeed = wallJumpVelocity.y;
            isWallGlued = false;
            return;
        }

        if (jumpInput && (isGrounded || currentNumberOfJumps < maxJumps))
        {
            currentNumberOfJumps++;
            verticalSpeed = jumpForce;
        }
    }


    //Colision ---------------
    //Ground Check ---------------
    private void GroundCheck()
    {
        //WallColision
        isTouchingGround = Physics2D.Raycast(groundCheck.position, Vector3.down, groundCheckRadius, groundLayer);

        isGrounded = Physics2D.OverlapCircle(groundCheck.position, groundCheckRadius, groundLayer);
    }

    //Wall Check ---------------

    private void WallCheck()
    {
        Vector3 origin;
        Vector3 direction = Vector3.right * faceDirection;

        //Colocar el punto de origen según la detección del suelo
        if (isGrounded)
        {
            origin = transform.position + Vector3.up * wallRayHeight;
        }
        else
        {
            origin = transform.position + Vector3.up * 0.1f;
        }

        isWallCollision = Physics2D.Raycast(origin, direction, wallRayDistance, groundLayer);
        Debug.DrawRay(origin, direction * wallRayDistance, Color.magenta);

        if(isWallCollision && !isTouchingGround)
        {
            isWallGlued = true;
        }
        else if(!isWallCollision || isTouchingGround)
        {
            isWallGlued = false;
        }
    }
```

- `isTouchingGround` es un Raycast hacia abajo de `groundCheckRadius`, más estricto que el OverlapCircle: el círculo puede tocar la pared y dar un falso «suelo».
- Mientras `isWallGlued`, `UpdateHorizontalVelocity()` sale al principio (`return`) y no pisa la velocidad del salto en pared.
- En el salto, `UpdateDirection()` usa el input actual para elegir hacia qué lado sale; `OnDrawGizmos` dibuja en azul la dirección del salto.

#### Variantes del player en `Mechanics_All` (2022-23)
`U08_Mecánicas/2022-23_Mechanics_All/Assets/PlayerMovement/PlayerScripts/_Extra/` tiene copias del `PlayerMovement` de 2022-23 (aceleración con `Clamp`) con una mecánica cada una, y cada una con su player en la escena:
- **`DoubleJump_PlayerMov`** (Player_DoubleJump, `jumpCount = 2`): salta `if (jumpButton && (isGrounded || actualJumps < jumpCount))` y pone `actualJumps = 0` al tocar el suelo.
- **`Liana_PlayerMovement`** + **`LianaSystem`** (trigger, `positionOffset = 0.5`): al entrar en la liana y pulsar arriba, `LianaEnter()` para el Rigidbody y lo pasa a `Kinematic`. `LianaMovement()` sube y baja con el eje vertical (`transform.position += Vector3.up * lianaSpeedMovement * verticalInput * Time.deltaTime`) y `LianaSystem` coloca al player pegado a la liana según su dirección. Saltar o tocar el suelo llama a `LianaExit()`, que lo devuelve a `Dynamic`.
- **`Grap_PlayerMov`** + **`HookGrappling`** (gancho): con el clic izquierdo lanza un Raycast hacia el ratón contra la layer `GrapplingPoint`. Si acierta, conecta un `SpringJoint2D` a ese punto y dibuja la cuerda con un `LineRenderer`. Al soltar o tocar el suelo se desactiva. El ratón se pasa a coordenadas del mundo con `Camera.main.ScreenPointToRay` y un `Plane`:

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class HookGrappling : MonoBehaviour
{
    public LineRenderer lineRenderer;
    public SpringJoint2D springJoint2D;

    public bool isGrappling;
    public float distance;
    public LayerMask grapplingLayer;

    public Transform hookPivot;
    public Transform firePoint;
    [Range(0, 60)] public float rotationSpeed = 4;

    private Vector2 grapplePoint;


    public Transform grapPoint;


    private void Update()
    {
        HookBehaviour();

        grapPoint.position = GetWorldPos();
    }

    private void HookBehaviour()
    {
        Vector3 direction = GetWorldPos() - firePoint.position;

        if (Input.GetKeyDown(KeyCode.Mouse0) && Physics2D.Raycast(firePoint.position, direction.normalized, distance, grapplingLayer))//SetPoint
        {
            grapplePoint = GetWorldPos();
            springJoint2D.connectedAnchor = grapplePoint;

            isGrappling = true;
        }
        else if (Input.GetKey(KeyCode.Mouse0) && isGrappling)
        {
            SetGrapplePoint(grapplePoint);
        }
        else if (Input.GetKeyUp(KeyCode.Mouse0) && isGrappling)
        {
            StopGrappling();
        }

        springJoint2D.enabled = isGrappling;
    }
    public void StopGrappling()
    {
        SetGrapplePoint(firePoint.position);
        isGrappling = false;
    }
    private void SetGrapplePoint(Vector3 point)
    {
        lineRenderer.SetPosition(0, firePoint.position);
        lineRenderer.SetPosition(1, point);
    }

    //Aim Behaviour
    private Vector3 GetWorldPos()
    {
        Ray mousePos = Camera.main.ScreenPointToRay(Input.mousePosition);
        Plane screen = new Plane(Vector3.forward, Vector3.zero);
        float distance;
        screen.Raycast(mousePos, out distance);
        return mousePos.GetPoint(distance);
    }
}
```

En `Grap_PlayerMov`, mientras `hookGrap.isGrappling` el script no ejecuta su movimiento (sale de `Update`), y así deja que el SpringJoint2D balancee al player.

#### Fundamentos de movimiento (2023-24)
`U08_Mecánicas/2023-24_U8_Mechanics/Assets/Scripts/Characters/_ExampleScripts/` tiene tres ejemplos previos al player completo:
- **`SimpleMovement`** (characterSpeed = 5): movimiento en 8 direcciones sobre el Transform. Comenta la diferencia entre `GetAxis` (valores entre -1 y 1) y `GetAxisRaw` (-1, 0, 1) y explica la magnitud y la normalización (`Normalize()`/`normalized`) para que la diagonal no sea más rápida. En 2022-23, `E_PlayerMovement` hace lo mismo con `direction.normalized`.
- **`GridMovement`**: movimiento por casillas.
- **`ForcesMovement`**: movimiento con fuerzas del Rigidbody.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class GridMovement : MonoBehaviour
{
    //El movimiento de este script se realiza de "cuadradito" en "cuadradito", siguiendo la grid

    public bool isCharacterMoving;//Me indicará si se mueve o no
    public Vector3 gridOffset;

    public float characterSpeed;
    public Vector3 targetPosition; //Punto al que debe dirigirse

    //Inputs
    public float xAxisInput;
    public float yAxisInput;

    private void Start()
    {
        //Al iniciar el juego:

        //Coloca el player en el centro del cuadrado de la grid
        //  - Siempre se mueve de 1 en 1, así que siempre permanecerá en el centro
        transform.position = transform.position + gridOffset;
        //Empiezas en la posición actual
        targetPosition = transform.position;
    }

    private void Update()
    {
        HandleInputs();
        HandleMovement();
    }

    private void HandleInputs()
    {
        xAxisInput = Input.GetAxisRaw("Horizontal");
        yAxisInput = Input.GetAxisRaw("Vertical");
    }

    private void HandleMovement()
    {
        //Target
        SetTargetPosition();

        if (isCharacterMoving)
        {
            //Vector3.MoveTowards(current, target, maxDistanceDelta)
            //  - Current: Punto incial A --> En este caso sera la posición actual, es decir, transform.position
            //  - Target: Punto final B --> El punto al que se va a dirigir
            //  - maxDistanceDelta: Velocidad/Interpolation --> puede funcionar como velocidad o como interpolación entre A y B
            transform.position = Vector3.MoveTowards(transform.position, targetPosition, characterSpeed * Time.deltaTime);

            //Llega a punto B
            if (Vector3.Distance(transform.position, targetPosition) < 0.1f) //Distancia entre A y B, prácticamente 0
            {
                transform.position = targetPosition; //Ajustamos la posición A a punto B de manera exacta (ahora sí, la distancia es 0)
                isCharacterMoving = false;
            }
        }
    }

    //Una vez llegado al punto B (isCharacterMoving == false) comprueba si se debe mover o no
    private void SetTargetPosition()
    {
        //!isCharacterMoving --> isCharacterMoving == false
        if (!isCharacterMoving)
        {
            if(xAxisInput != 0)
            {
                targetPosition = targetPosition + Vector3.right * xAxisInput;
                isCharacterMoving = true;
            }
            else if(yAxisInput != 0)
            {
                targetPosition = targetPosition + Vector3.up * yAxisInput;
                isCharacterMoving = true;
            }
        }
    }

}
```

`GridMovement` (characterSpeed = 3, gridOffset = (0.5, 0.5, 0)) solo acepta un nuevo input cuando ha llegado a la casilla: suma una unidad a `targetPosition` y se mueve hacia ella con `Vector3.MoveTowards`. Al llegar, ajusta la posición exacta para no acumular errores.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class ForcesMovement : MonoBehaviour
{
    public Rigidbody2D rb;

    [Header("Movement Settings")]
    public float movementForce;
    public float jumpForce;

    [Header("Input Settings")]
    public float xAxisInput;
    public bool jumpInput;

    private void Start()
    {

    }
    private void Update()
    {
        GetInputs();
        HandleMovement();
    }

    private void GetInputs()
    {
        //Asigno el valor de "Horizontal" input a xAxisInput (Los inputs que detecta Unity están en Edit>Project Settings>InputManager)
        xAxisInput = Input.GetAxisRaw("Horizontal");

        //jumpInput = Input.GetKeyDown(KeyCode.Space);
        jumpInput = Input.GetButtonDown("Jump");
    }

    private void HandleMovement()
    {
        //Transform - Mueve hacia la derecha
        //transform.position = transform.position + Vector3.right;
        //transform.position += Vector3.right;

        //Rigidbody - Mueve hacia la deracha, exactamente igual que el transform. Lo hace utilizando el motor de físicas.
        //rb.position = rb.position + Vector3.right;
        //rb.position += Vector3.right;

        //Añade una fuerza, calculada por el rigidbody, en una dirección --> Aplicar un incremento
        //  - Dirección derecha-izquierda, depende del xAxisInput

        rb.AddForce(Vector3.right * xAxisInput * movementForce, ForceMode2D.Force);

        if (jumpInput == true)
        {
            rb.AddForce(Vector3.up * jumpForce, ForceMode2D.Impulse);
        }

        //Permite saber la velocidad a la que se mueve y además, se puede utilizar para aplicar la velocidad deseada
        //  - Clamp - Implica limitar un valor en un mínimo y un máximo
        float xVelocity = Mathf.Clamp(rb.velocity.x, -movementForce, movementForce);
        float yVelocity = Mathf.Clamp(rb.velocity.y, -40, jumpForce);

        rb.velocity = new Vector3(xVelocity, yVelocity, 0);
        Debug.Log(rb.velocity);
    }
}
```

`ForcesMovement` (movementForce = 6, jumpForce = 13, Rigidbody2D con Gravity Scale = 3) usa `ForceMode2D.Force` para moverse e `Impulse` para saltar. Como las fuerzas se acumulan, limita después la velocidad con `Mathf.Clamp` sobre `rb.velocity`. No comprueba el suelo, así que se puede saltar en el aire.

#### `PlayerStats.cs`
Datos del player: vida, monedas, llaves y checkpoint. El resto de mecánicas solo llaman a sus funciones públicas.

```csharp
using UnityEngine;

public class PlayerStats : MonoBehaviour
{
    [Header("Vida")]
    public int maxHealth = 100;
    public int currentHealth;

    [Header("Coleccionables")]
    private int coins = 0;
    private int keys = 0;

    [Header("Checkpoint")]
    private Vector3 checkpointPosition;

    void Awake()
    {
        currentHealth = maxHealth;
        checkpointPosition = transform.position;
    }

    // --- VIDA ---
    public void TakeDamage(int damage)
    {
        currentHealth -= damage;
        currentHealth = Mathf.Clamp(currentHealth, 0, maxHealth);

        if (currentHealth <= 0)
            TeleportToCheckpoint();
    }

    public void Heal(int amount)
    {
        currentHealth += amount;
        currentHealth = Mathf.Clamp(currentHealth, 0, maxHealth);
    }

    // --- CHECKPOINT ---
    public void SetCheckpoint(Vector3 position)
    {
        checkpointPosition = position;
    }

    public void TeleportToCheckpoint()
    {
        transform.position = checkpointPosition;
        currentHealth = maxHealth;
    }

    // --- MONEDAS ---
    public void AddCoins(int amount)
    {
        coins += amount;
    }

    public int GetCoins()
    {
        return coins;
    }

    // --- LLAVES ---
    public void AddKey(int amount = 1)
    {
        keys += amount;
    }

    public int GetKeys()
    {
        return keys;
    }

    public void UseKey(int usedKeys)
    {
        if (keys >= usedKeys)
            keys -= usedKeys;
    }
}
```

- En `Awake` llena la vida y toma la posición inicial como primer checkpoint.
- `TakeDamage` y `Heal` limitan la vida entre 0 y `maxHealth` con `Mathf.Clamp`. Con vida 0 el player vuelve al checkpoint con la vida llena.
- `UseKey(int usedKeys)` solo gasta llaves si hay suficientes. En `2025-26_U6_Mechanics` (v1) era `UseKey()` y quitaba una sola.

#### Plataformas
**`MovingPlatformSystem.cs`**: mueve una plataforma entre dos puntos y espera `stopTime` en cada extremo.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class MovingPlatformSystem : MonoBehaviour
{
    public Transform platform;
    public Transform pointA;
    public Transform pointB;
    private Vector3 target;

    public float platformSpeed;

    //Timer
    public float stopTime;
    private float timer;

    private void Start()
    {
        target = pointB.position;
    }

    private void Update()
    {
        if (timer < stopTime)
        {
            timer += Time.deltaTime;
        }
        else
        {
            UpdateMovement();
        }
    }

    private void UpdateMovement()
    {
        // Se mueve la plataforma según el "target"
        platform.position = Vector3.MoveTowards(platform.position, target, platformSpeed * Time.deltaTime);

        // Se calcula la distancia para saber si llegó al "target"
        float distance = Vector3.Distance(platform.position, target);
        if(distance < 0.05f)
        {
            timer = 0;

            // Comprobar si el "target" es el punto A o punto B
            if (target == pointA.position)
            {
                target = pointB.position;
            }
            else if (target == pointB.position)
            {
                target = pointA.position;
            }
        }
    }
}
```

El temporizador cuenta hasta `stopTime`; después, `Vector3.MoveTowards` avanza hacia `target`. Al llegar (distancia < 0.05), reinicia el temporizador y cambia el objetivo al otro punto.

**`ActivationMovingPlatformSystem.cs` + `ActivatePlatforms.cs`**: es el mismo script con una bandera `platformActivation`: `Update` sale con `return` hasta que alguien llama a `ActivatePlatforms()`. El activador lo hace cuando el player entra con las llaves suficientes:

```csharp
using UnityEngine;

public class ActivatePlatforms : MonoBehaviour
{
    public ActivationMovingPlatformSystem[] platformSystems;
    public int requiredKeys = 1;

    void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.CompareTag("Player"))
        {
            PlayerStats player = collision.GetComponent<PlayerStats>();
            if (player != null && player.GetKeys() >= requiredKeys)
            {
                player.UseKey(requiredKeys);
                for (int i = 0; i < platformSystems.Length; i++)
                {
                    platformSystems[i].ActivatePlatforms();
                }
            }
        }
    }
}
```

**`SetParentPlatform.cs`**: hace que el player viaje con la plataforma.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SetParentPlatform : MonoBehaviour
{
    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player" && transform.position.y < collision.transform.position.y)
        {
            //El player (collision.transform) pasará a formar parte de la plataforma (transform)
            //  - SetParent() --> Elige el padre
            collision.transform.SetParent(transform);
        }
    }

    private void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player")
        {
            //El player (collision.transform) dejará de formar parte de la plataforma (vacío)
            //  - SetParent() --> Elige el padre
            collision.transform.SetParent(null);
        }
    }
}
```

Solo lo hace hijo si el player está por encima de la plataforma (ha caído sobre ella, no la ha tocado de lado o por debajo). Como hijo, se mueve con ella; al salir, `SetParent(null)` lo devuelve a la raíz.

**`BouncePlatform.cs`** y **`SlipperySurface.cs`**: modifican el movimiento a través de las funciones públicas de `PlayerMovement`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class BouncePlatform : MonoBehaviour
{
    public float bounceForce; //Fuerza de rebote que se aplicará al player

    private void OnCollisionEnter2D(Collision2D collision)
    {
        if(collision.gameObject.tag == "Player")
        {
            //Acceder al player movement para utilizar una función preparada para esta mecánica
            //  - Esa función aplicará un "salto" con la fuerza de rebote de este script
            PlayerMovement playerMovement = collision.gameObject.GetComponent<PlayerMovement>();

            //Función del player para que se aplica la fuerza y salte
            playerMovement.ApplyBounceForce(bounceForce);
        }
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SlipperySurface : MonoBehaviour
{
    public float slipperyAcceleration;
    public float slipperyDeceleration;

    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player")
        {
            //Acceder al player movement para utilizar una función preparada para esta mecánica
            //  - Esa función aplicará la aceleración de esta superficie (slipperyAcceleration y slipperyDeceleration)
            PlayerMovement playerMovement = collision.gameObject.GetComponent<PlayerMovement>();

            //Función del player para que cambie su acceleración
            playerMovement.SetNewAcceleration(slipperyAcceleration, slipperyDeceleration);
        }
    }
    private void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player")
        {
            //Acceder al player movement para utilizar una función preparada para esta mecánica
            //  - Esa función devolverá el valor por defecto de aceleración
            PlayerMovement playerMovement = collision.gameObject.GetComponent<PlayerMovement>();

            //Función del player que restaura la aceleración
            playerMovement.SetDefautlAcceleration();
        }
    }
}
```

La superficie resbaladiza baja la aceleración y la deceleración (20 y 10 frente a 50 y 25 del player) mientras dura la colisión, y las restaura en `OnCollisionExit2D`.

**`FallingPlatform.cs`**: al pisarla vibra, cae y, pasado `fallingTime`, vuelve a su sitio.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class FallingPlatform : MonoBehaviour
{
    public float vibrationAmplitude;
    public float vibrationFrecuency;
    public float vibrationDuration;
    private float vibrationTimer;
    private bool isVibrating;

    public float fallingSpeed;
    private Vector3 startPosition;

    public float fallingTime;
    private float fallingTimeCount;
    private bool isFalling;

    //---
    //Es posible cambiar el color
    //public SpriteRenderer colorPlatform;
    //public Color fallingColor;

    private void Start()
    {
        //Guardar la posición inicial de la plataforma
        startPosition = transform.position;
    }

    private void Update()
    {
        if (isVibrating)
        {
            VibratingBehaviour();
        }
        else if (isFalling == true)
        {
            FallingBehaviour();
        }
    }

    private void FallingBehaviour()
    {
        transform.position += Vector3.up * fallingSpeed * Time.deltaTime;

        //Contando tiempo de caída
        fallingTimeCount += Time.deltaTime;

        if(fallingTimeCount >= fallingTime)
        {
            ResetPlatform();
        }
    }

    private void VibratingBehaviour()
    {
        //y(x,t) = A sin(kx−ωt) --> Ecuación Senoidal
        float x = vibrationAmplitude * Mathf.Sin(vibrationFrecuency * Time.time);
        //Recordar sumar la posición inicial para que no se vaya al punto (0,0)
        transform.position =  startPosition + Vector3.right * x;

        vibrationTimer += Time.deltaTime;
        if(vibrationTimer >= vibrationDuration)
        {
            isFalling = true;
            isVibrating = false;
            vibrationTimer = 0f;
        }
    }

    private void ResetPlatform()
    {
        //Devolver la plataforma a su posición inicial
        //Reset de todo
        //Reset de posición
        transform.position = startPosition;

        //Reset de caída
        isFalling = false;
        fallingTimeCount = 0;

        //Reset de vibración

    }

    private void OnCollisionEnter2D(Collision2D collision)
    {
        if(isFalling || isVibrating)
        {
            return; //Corta la función en esta línea y no ejecuta lo que sigue
        }


        if(collision.gameObject.tag == "Player" && transform.position.y < collision.transform.position.y)
        {
            isVibrating = true;
            //colorPlatform.color = fallingColor;
        }
    }
}
```

- Funciona como una pequeña máquina de estados con dos booleanas: reposo → vibrando → cayendo → reposo.
- La vibración es una senoide, `amplitud * Mathf.Sin(frecuencia * Time.time)`, sumada a la posición inicial (si no, la plataforma iría al punto (0,0)).
- `fallingSpeed` es negativo (-6) porque se multiplica por `Vector3.up`.
- El `return` al principio de `OnCollisionEnter2D` evita reiniciar la caída si se vuelve a tocar mientras cae.

**`BreakPlatform.cs`**: al recibir un impacto desde arriba de un objeto con tag `Bullet`, pasa las partes a `Dynamic` (caen por gravedad) y destruye el sprite entero.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class BreakPlatform : MonoBehaviour
{
    public GameObject spriteToDestroy;
    public Rigidbody2D[] spriteParts;

    private void OnCollisionEnter2D(Collision2D collision)
    {

        if (collision.gameObject.tag == "Bullet" && transform.position.y < collision.transform.position.y)
        {
            for (int i = 0; i < spriteParts.Length; i++)
            {
                spriteParts[i].bodyType = RigidbodyType2D.Dynamic;
            }

            Destroy(spriteToDestroy);
        }
    }
}
```

#### Peligros (hazards)
Todos hacen daño llamando a `PlayerStats.TakeDamage()`. Hay dos formas de detectar al player:

| Script | Mensaje | Uso |
| --- | --- | --- |
| `DamageCollision` | `OnCollisionEnter2D` | Objetos sólidos: pinchos, piedra |
| `DamageZone` | `OnTriggerEnter2D` | Zonas atravesables: lava |
| `ProgressiveDamageTrigger` | `OnTriggerEnter2D` + `OnTriggerStay2D` + `OnTriggerExit2D` | Daño periódico mientras se está dentro |

```csharp
using UnityEngine;

public class DamageCollision : MonoBehaviour
{
    public int damage = 10;

    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Player"))
        {
            PlayerStats player = collision.gameObject.GetComponent<PlayerStats>();
            if (player != null)
            {
                player.TakeDamage(damage);
            }
        }
    }
}
```

`DamageZone` es idéntico pero con `OnTriggerEnter2D(Collider2D collision)` y `collision.CompareTag`/`collision.GetComponent`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class ProgressiveDamageTrigger : MonoBehaviour
{
    public int damage;

    public float damageDelay;
    private float damageTimer;

    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.tag == "Player")
        {
            PlayerStats stats = collision.GetComponent<PlayerStats>();
            stats.TakeDamage(damage);
        }
    }

    private void OnTriggerStay2D(Collider2D collision)
    {
        //1. Filtrar y SOLO detectar el player
        if (collision.tag == "Player")
        {
            //He filtrado el player --> collision = a acceso directo al player

            //2. Crear el temporizador y su condición
            damageTimer += Time.deltaTime;
            if(damageTimer > damageDelay)
            {
                //3. Aplicar daño al player - PlayerStats tiene una función llamada UpdateHealth(aplicar damage)
                PlayerStats stats = collision.GetComponent<PlayerStats>();
                stats.TakeDamage(damage);

                //4. Resetear temporizador
                damageTimer = 0;
            }
        }
    }

    private void OnTriggerExit2D(Collider2D collision)
    {
        if (collision.tag == "Player")
        {
            damageTimer = 0;
        }
    }
}
```

Hace daño al entrar y luego, mientras el player sigue dentro, cada `damageDelay` segundos. Al salir, el temporizador se reinicia.

**`SmashingStoneSystem.cs`**: una piedra que vibra, aplasta (rápido) hasta el punto B, vibra y vuelve (despacio) al punto A, en bucle.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SmashingStoneSystem : MonoBehaviour
{
    [Header("Damage Collider")]
    public Collider2D damageCollider;
    //public BoxCollider2D damageCollider;

    [Header("Smashing Stone Settings")]
    public Transform stone;
    public Transform pointA;
    public Transform pointB;
    private Vector3 vibrationPosition;

    [Header("Time Settings")]
    public float startMovingTime;
    private float movingTimer;

    [Header("Movement Settings")]
    public float smashingSpeed;
    public float returningSpeed;
    private bool isSmashing;

    [Header("Vibration Settings")]
    public float vibrationAmplitude;
    public float vibrationFrequency;
    public float vibrationDuration;
    private float vibrationTimer;
    private bool isVibrating;

    private void Start()
    {
        vibrationPosition = stone.position;
        isVibrating = true;
        isSmashing = true;
    }

    private void Update()
    {
        //1. Temporizador
        movingTimer += Time.deltaTime;

        if (movingTimer > startMovingTime)
        {
            //3. Interviene la vibración antes de caer
            //  - VibratingBehaviour se anula a si mismo
            //  - Cada vez que llega a un punto resetea la vibración también
            if (isVibrating)
            {
                VibratingBehaviour();
            }
            else
            {
                //2. Saber si cae o sube
                if (isSmashing)
                {
                    SmashingBehaviour();
                }
                else
                {
                    ResetBehaviour();
                }
            }
        }
    }

    private void VibratingBehaviour()
    {
        float x = vibrationAmplitude * Mathf.Sin(vibrationFrequency * Time.time);

        //Aplicar el cálculo de la vibración ("x")
        //  - Movimiento (.position)
        //  - En la rotación (.rotation)
        stone.position = vibrationPosition + Vector3.right * x;
        stone.rotation = Quaternion.Euler(Vector3.forward * x);
        //stone.position = vibrationPosition + Vector3.up * x; --> Vertical

        vibrationTimer += Time.deltaTime;
        if (vibrationTimer > vibrationDuration)
        {
            //Importante: Resetear posición y rotación
            stone.rotation = Quaternion.Euler(Vector3.zero);
            stone.position = vibrationPosition;

            vibrationTimer = 0;
            isVibrating = false;
        }
    }

    //3A - Comporatmiento de la smashingStone al aplastar
    //  - Calcula distancia con punto B para saber cuándo cambiar a estado de reposo
    //  - Mueve a punto B
    //  - Velocidad mayor --> smashingSpeed
    private void SmashingBehaviour()
    {
        if(!damageCollider.enabled) damageCollider.enabled = true;

        float distance = Vector3.Distance(stone.position, pointB.position);
        if(distance < 0.05f)
        {
            damageCollider.enabled = false;
            vibrationPosition = stone.position;
            isVibrating = true;
            isSmashing = false;
            movingTimer = 0;
            return;
        }

        stone.position = Vector3.MoveTowards(stone.position, pointB.position, Time.deltaTime * smashingSpeed);
    }
    //3B - Comportamiento de la smashingStone al recuperar posición
    //  - Calcula distancia con punto A para saber cuándo cambiar a estado de aplastar
    //  - Mueve a punto A
    //  - Velocidad menor --> returningSpeed

    private void ResetBehaviour()
    {
        float distance = Vector3.Distance(stone.position, pointA.position);
        if (distance < 0.05f)
        {
            vibrationPosition = stone.position;
            isVibrating = true;
            isSmashing = true;
            movingTimer = 0;
            return;
        }

        stone.position = Vector3.MoveTowards(stone.position, pointA.position, Time.deltaTime * returningSpeed);

    }
}
```

```mermaid
stateDiagram-v2
    [*] --> Espera
    Espera --> Vibrando: movingTimer > startMovingTime
    Vibrando --> Aplastando: vibrationTimer > vibrationDuration (isSmashing)
    Vibrando --> Volviendo: vibrationTimer > vibrationDuration (!isSmashing)
    Aplastando --> Espera: llega a pointB (isSmashing = false)
    Volviendo --> Espera: llega a pointA (isSmashing = true)
```

El collider de daño solo está activo mientras baja, así que tocar la piedra en reposo no hace daño. La vibración se aplica a la posición y a la rotación, y al terminar se restauran las dos.

**`MechanicalSpikeSystem.cs`**: repite el patrón de `SmashingStoneSystem` con un array de colliders. Los pinchos vibran, salen hacia `pointB` (`appearingSpeed`) con los colliders activados, vibran y vuelven a `pointA` (`returningSpeed`), donde los colliders se desactivan.

**`FallingSpikeSystem.cs`**: repite el patrón de `FallingPlatform` (vibrar → caer → volver) sobre el Transform `spike` hijo. Se activa con `OnTriggerEnter2D` cuando el player pasa por debajo, en la zona del trigger del sistema; el pincho hijo lleva `DamageCollision`.

#### Elementos interactivos
Todos siguen el mismo esquema: trigger → `CompareTag("Player")` → `GetComponent<PlayerStats>()` → comprobar `null` → llamar a una función → (destruirse).

```csharp
using UnityEngine;

public class Coin : MonoBehaviour
{
    public int value = 1;

    void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.CompareTag("Player"))
        {
            PlayerStats player = collision.GetComponent<PlayerStats>();
            if (player != null)
            {
                player.AddCoins(value);
                Destroy(gameObject);
            }
        }
    }
}
```

- `Key` llama a `player.AddKey()` y se destruye.
- `ApplyHeal` llama a `player.Heal(healValue)` y se destruye.
- `Checkpoint` llama a `player.SetCheckpoint(transform.position + Vector3.up)`: guarda un punto un poco por encima para reaparecer sobre el suelo.
- `Door` comprueba las llaves:

```csharp
using UnityEngine;

public class Door : MonoBehaviour
{
    public GameObject doorObj;
    public int requiredKeys = 1;

    void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.CompareTag("Player"))
        {
            PlayerStats player = collision.GetComponent<PlayerStats>();
            if (player != null && player.GetKeys() >= requiredKeys)
            {
                player.UseKey(requiredKeys);
                Destroy(doorObj); // o animación
            }
        }
    }
}
```

#### Depuración de colisiones: `Collision2DDebugger` / `Trigger2DDebugger`
Cambian el color del sprite y escriben en la consola en cada fase de contacto con el player: Enter (rojo / verde), Stay (magenta / amarillo), Exit (blanco). Sirven para ver cuándo se llama cada mensaje.

```csharp
using UnityEngine;

public class Collision2DDebugger : MonoBehaviour
{
    [Header("Colores por Estado")]
    public Color enterColor = Color.red;
    public Color stayColor = Color.magenta;
    public Color exitColor = Color.white;

    private SpriteRenderer spriteRenderer;

    void Awake()
    {
        spriteRenderer = GetComponentInChildren<SpriteRenderer>();
    }

    void OnCollisionEnter2D(Collision2D collision)
    {
        if(collision.gameObject.CompareTag("Player"))
        {
            spriteRenderer.color = enterColor;
            Debug.Log("Collision Enter: " + collision.gameObject.name);
        }
    }

    void OnCollisionStay2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Player"))
        {
            spriteRenderer.color = stayColor;
            Debug.Log("Collision Stay: " + collision.gameObject.name);
        }
    }

    void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Player"))
        {
            spriteRenderer.color = exitColor;
            Debug.Log("Collision Exit: " + collision.gameObject.name);
        }
    }
}
```

`Trigger2DDebugger` es igual, con `OnTriggerEnter2D/Stay2D/Exit2D(Collider2D other)` y un collider con Is Trigger.

#### Mecánicas de otros años
Scripts del entorno que no están en la base. Implementan ideas parecidas con otros nombres o añaden mecánicas:

| Script (año, proyecto) | Qué hace |
| --- | --- |
| `SinkingPlatform` (2021-22) | Plataforma que se hunde acelerando (`sinkSpeed`) mientras el player está encima (lo emparenta con `SetParent`) y vuelve a su sitio (`returnSpeed`) al bajarse |
| `PlatformSystem` (2021-22, 2022-23) | Antecesor de `MovingPlatformSystem` (A ↔ B con `Vector3.MoveTowards`) |
| `LavaBall` / `FireBall` (2021-22, 2022-23) | Bola de lava que salta cada cierto tiempo y vuelve a su posición inicial: en 2021-22 con gravedad propia sobre el Transform, en 2022-23 con `AddForce` |
| `LaserSystem` (2022-23) | Láser que se enciende y apaga (`SetActive(!laser.activeSelf)`) cada `activationTime` y hace daño al entrar en su trigger |
| `SpikeSystem`, `SpikesSystem`, `SmashingStone` (2021-22) | Primeras versiones de los pinchos que caen y de la piedra |
| `DamageTrigger` (2022-23 `Mechanics_All`) | Un solo script para daño único o constante (`isConstantDamage`, `damageCoolDown`) |
| `Collectable` (2022-23 `Mechanics_All`) | Un coleccionable genérico con un `enum CollectableType` y un valor |
| `DoorSystem` (2022-23 `Mechanics_All`) | Puerta que se abre con la tecla E si hay llaves: se desplaza de `pointA` a `pointB` y muestra un texto |
| `CoinBehaviour`, `KeyBehaviour`, `PotionBehaviour`, `CheckpointBehaviour`, `DoorBehaviour` (2024-25) | Equivalentes 2024-25 de `Coin`, `Key`, `ApplyHeal`, `Checkpoint` y `Door` |
| `CollisionDetection` / `TriggerDetection` (2024-25), `CollisionDetect` / `TriggerDetect` (2022-23) | Equivalentes de los debuggers de colisión |
| `SetCollisionParent`, `PlatformSystemController` (2023-24 v2) | Equivalentes de `SetParentPlatform` y de la plataforma móvil |
| `CameraFollow` (2022-23), `CameraController` + `CameraOffsetController` (2023-24, 2024-25) | Cámara que sigue al player con `Vector3.Slerp` y la limita entre dos puntos con `Mathf.Clamp`; un trigger cambia el offset Z (ver [07](07-elementos-videojuego.md)) |
| `InfoPointBehaviour`, `UIGameplayController`, `UIMenuController`, `UIGameOverController`, `SceneController` (2024-25 v4) | Cartel informativo con Animator y sonido, pausa con Escape (`Time.timeScale`) y cambio de escena |

Los scripts de enemigos, ataque y disparo de estos proyectos (`EnemyMovement`, `EnemyStateController`, `PlayerAttack`, `SimpleBullet`…) corresponden a los temas [18 · IA de enemigo](18-ia-enemigo.md) y [19 · Animación (y ataque)](19-animacion.md).

### Cómo funciona
1. **`Awake`**: `PlayerStats` llena la vida y guarda el checkpoint inicial.
2. **`Start`**: `PlayerMovement` fija la aceleración por defecto; las plataformas guardan su posición inicial o su primer objetivo.
3. **`Update`** del player, cada frame: `UpdateInputs()` → `GroundCheck()` → `WallCheck()` → `UpdateMovement()` (horizontal → vertical → `rb.linearVelocity`).
4. **Física**: el Rigidbody2D mueve al player con esa velocidad y resuelve los choques. Se disparan los mensajes:
   - `OnCollisionEnter2D` / `OnCollisionExit2D` en plataformas sólidas: rebote, hielo, emparentar, caída, daño por contacto.
   - `OnTriggerEnter2D` / `OnTriggerStay2D` / `OnTriggerExit2D` en zonas: monedas, llaves, puerta, curación, checkpoint, lava, daño progresivo, activadores.
5. Esos scripts cambian el player solo por sus funciones públicas (`ApplyBounceForce`, `SetNewAcceleration`, `TakeDamage`, `AddCoins`…). En el frame siguiente, `PlayerMovement` ya calcula con los valores nuevos.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| `Input.GetAxisRaw("Horizontal")` | Eje horizontal sin suavizado: -1, 0 o 1 |
| `GetButtonDown` / `GetButton` | Pulsación instantánea (salto) / botón mantenido (salto largo) |
| `Mathf.MoveTowards(a, b, paso)` | Acerca un valor a otro sin pasarse, como mucho `paso` por llamada: acelerar y frenar |
| `Mathf.Clamp(v, min, max)` | Limita un valor entre un mínimo y un máximo |
| `rb.linearVelocity` | Velocidad del Rigidbody2D en Unity 6 (`rb.velocity` en versiones anteriores) |
| Gravedad propia | `Gravity Scale = 0` y sumar `gravityForce * Time.deltaTime` a la velocidad vertical |
| Salto mantenido | Dividir la gravedad mientras se mantiene el botón y se sube |
| `Physics2D.OverlapCircle` | Detecta colliders dentro de un círculo filtrando por LayerMask (suelo) |
| `Physics2D.Raycast` | Lanza un rayo desde un origen, en una dirección y con una distancia (pared) |
| `LayerMask` | Filtro de layers que deben detectar las consultas de física |
| `Gizmos` / `Debug.DrawRay` | Dibujan formas y rayos en la vista Scene para depurar |
| `transform.SetParent()` | Cambia el padre de un objeto: el player viaja con la plataforma |
| `RigidbodyType2D` | Dynamic (afectado por la física) / Kinematic (solo se mueve por código) |

## Errores comunes
- Mover el Transform directamente cuando el objeto tiene Rigidbody: el movimiento no pasa por las físicas (comentarios de `2024-25_U6_Mechanics_v3`: «Afectar al Transform pasando por las fisicas (Tiene preferencia)»).
- El rayo de pared en el suelo se solapa con el propio suelo: por eso el origen sube `wallRayHeight` cuando `isGrounded` (presentación 2025-26).
- Olvidar sumar la posición inicial en la vibración: el objeto se va al punto (0,0) (comentario de `FallingPlatform`).
- Vibraciones que no restauran posición y rotación al acabar («Importante: Resetear posición y rotación», `SmashingStoneSystem`).

> [!NOTE] Ampliación
> El proyecto base asigna `rb.linearVelocity` en `Update`. Las versiones 2021-22 y 2022-23 (`U8_Mechanics`) aplicaban la velocidad en `FixedUpdate`, que es el paso de la física. Con asignación directa de velocidad las dos opciones funcionan, pero si se usa `AddForce` conviene hacerlo en `FixedUpdate`.
