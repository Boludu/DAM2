# 20 · Proyectos de evaluación y prototipos

> **Fuentes:** proyectos `_Prototipos/2025-26_all_units_project` (Unity 6000.3.15f1) · `_Sin unidad/2024-25_CEF_Recuperación` y `_Sin unidad/2024-25_CEF_Recuperación_v2` (Unity 2022.3.47f1) · `_General/2025-26_EF_1erTri` (Unity 2022.3.62f2)
> **Versiones:** base 2025-26 `all_units_project` (el más completo: 25 scripts, tres niveles de IA, curación, ataque del jugador, HUD con barra de vida, menús y Game Over; API nueva `linearVelocity`, `CompareTag` en los interactuables) · añadido de 2024-25 `CEF_Recuperación`: cámara con límites (`CameraController`), plataforma de rebote, enemigo que patrulla hacia un objetivo aleatorio, `UIGameplayController`/`UIMenuController` y el `PlayerStats` con respawns · `CEF_Recuperación_v2`: scripts idénticos a la v1, escena de juego con los objetos sin scripts · 2025-26 `EF_1erTri`: proyecto 3D aparte (jugador en tercera persona, monedas que abren una puerta, plataforma móvil 3D)
> **Anterior:** [19 · Animación (y ataque)](19-animacion.md) · **Siguiente:** —

> [!NOTE]
> Este tema no tiene presentación: la teoría se ha reconstruido a partir del proyecto. Son proyectos de examen, recuperación y prototipo que combinan lo visto en las unidades anteriores, así que muchos scripts son los mismos (a veces idénticos) que los de otros temas; en esos casos se enlaza al tema donde se explican en detalle.

## Objetivos
- Ver cómo se juntan en un único juego 2D de plataformas las mecánicas de todo el curso: movimiento, plataformas, trampas, coleccionables, enemigos, animación e interfaz.
- Repartir responsabilidades entre scripts: un script por mecánica que se comunica con `PlayerStats` mediante funciones públicas.
- Reconocer el patrón común de los objetos interactuables (trigger o colisión → filtrar el Player → `GetComponent<PlayerStats>()` → llamar a una función).
- Comparar tres niveles de inteligencia de enemigo (básico, medio y avanzado) construidos sobre el mismo "cuerpo".
- Montar el flujo de escenas Menú → Juego → Game Over con un `SceneController`.
- Aplicar las mismas ideas en 3D (proyecto `EF_1erTri`): movimiento relativo a la cámara, puerta que se abre al recoger monedas y plataforma móvil.

## Teoría

### Los cuatro proyectos
| Proyecto | Año | Qué es | Unidades que reutiliza |
| --- | --- | --- | --- |
| `2025-26_all_units_project` | 2025-26 | Prototipo 2D "con todas las unidades": menú, nivel con Tilemap, plataformas, trampas, monedas, curas, 12 enemigos, HUD, pausa y Game Over. Nombre de producto `EsUnaCopia` | [09](09-interfaz-unity.md), [12](12-tilemap.md), [16](16-fisicas-2d.md), [17](17-movimiento-jugador.md), [18](18-ia-enemigo.md), [19](19-animacion.md) |
| `2024-25_CEF_Recuperación` | 2024-25 | Proyecto de recuperación 2D con SpriteShape: escena `Gameplay` resuelta, menú, Game Over y una escena `SpriteShape_gameplay` con objetos "en construcción" | [09](09-interfaz-unity.md), [13](13-spriteshape.md), [15](15-diseno-de-nivel.md), [17](17-movimiento-jugador.md), [18](18-ia-enemigo.md) |
| `2024-25_CEF_Recuperación_v2` | 2024-25 | Mismos 19 scripts que la v1; su escena `Gameplay` solo tiene la interfaz y los objetos sin scripts (la sección `---- Construcción de Objetos -----`) | ídem |
| `2025-26_EF_1erTri` | 2025-26 | Proyecto 3D del primer trimestre: un nivel de ladrillos con grupos `A`, `B I`, `B II`, `C` dentro de `----- Exercise Base -----`, dos monedas y una puerta | [07](07-elementos-videojuego.md), [09](09-interfaz-unity.md), [15](15-diseno-de-nivel.md), [19](19-animacion.md) |

> [!NOTE] Ampliación
> En `all_units_project` los ejes personalizados del Input Manager se llaman `Esto, Es, Una, Copia, No, Puede, Ser, Presentada, En, Entrega, Final`: el proyecto es un prototipo de referencia del profesor y lleva esa "marca de agua" para que no se entregue como trabajo propio.

### Reparto de responsabilidades
Todos los proyectos 2D siguen la misma arquitectura: cada mecánica vive en su propio script y el estado del jugador (vida, vidas, monedas, checkpoint) está centralizado en **`PlayerStats`**. Los demás objetos no cambian variables del jugador directamente: buscan su `PlayerStats` y llaman a una función pública (`TakeDamage`, `Heal`, `AddCoins`, `SetCheckpoint`). La interfaz solo **lee** esos datos, en `LateUpdate()`.

```mermaid
flowchart LR
    Coin -- AddCoins --> PS[PlayerStats]
    ApplyHeal -- Heal --> PS
    Checkpoint -- SetCheckpoint --> PS
    DamageZone -- TakeDamage --> PS
    DamageCollision -- TakeDamage --> PS
    ProgressiveDamageTrigger -- TakeDamage --> PS
    AdvancedEnemyAttack -- TakeDamage --> PS
    PS -- "ChangeScene(GameOverScene)" --> SC[SceneController]
    UIPlayer -. "lee currentHealth / GetCoins()" .-> PS
    PlayerAttack -- UpdateEnemyHealth --> AED[AdvancedEnemyData]
```

### El patrón de los objetos interactuables
Monedas, curas, checkpoints y zonas de daño repiten los mismos cuatro pasos (están escritos como comentarios en `ApplyHeal.cs`):
1. Un collider detecta al jugador: **Is Trigger** + `OnTriggerEnter2D` para objetos que se atraviesan (moneda, cura, lava), o collider sólido + `OnCollisionEnter2D` para objetos que se tocan (pinchos, piedra).
2. Se filtra por tag: `collision.CompareTag("Player")` (2025-26) o `collision.tag == "Player"` (2024-25).
3. Se obtiene `PlayerStats` con `GetComponent` y, en 2025-26, se comprueba que no sea `null`.
4. Se llama a la función del jugador y, si es un coleccionable, se destruye el objeto con `Destroy(gameObject)`.

Para daño continuo se usa `OnTriggerStay2D` con un temporizador (`ProgressiveDamageTrigger`).

### Comportamientos con temporizador y "estados" booleanos
Las plataformas y trampas no usan corrutinas: guardan su posición inicial en `Start()`, y en `Update()` eligen qué hacer según unos `bool` (`isVibrating`, `isFalling`, `isSmashing`). Cada fase cuenta su tiempo con `timer += Time.deltaTime` y, al terminar, cambia los `bool` y resetea el contador. La vibración se calcula con una senoidal (comentario del curso: `y(x,t) = A sin(kx−ωt)`):

`x = vibrationAmplitude * Mathf.Sin(vibrationFrecuency * Time.time)` y se suma a la posición inicial para que el objeto no salte al punto (0,0).

```mermaid
stateDiagram-v2
    [*] --> Reposo
    Reposo --> Vibrando: el Player la pisa / entra en el trigger
    Vibrando --> Cayendo: vibrationTimer >= vibrationDuration
    Cayendo --> Reposo: fallingTimeCount >= fallingTime (ResetPlatform)
```

### Tres niveles de inteligencia de enemigo
Los tres enemigos de `all_units_project` comparten el "cuerpo" (`AdvancedEnemyMovement`, `AdvancedEnemyData`, `AdvancedEnemyAnimations`) y solo cambian el "cerebro" (el controlador de estados). La máquina de estados, los raycasts de pared/caída/salto y el ataque con Animation Event se explican en [18 · IA de enemigo](18-ia-enemigo.md).

| Prefab | Controlador | Estados | Detecta al Player | Ataca |
| --- | --- | --- | --- | --- |
| `BasicEnemy` | `BasicEnemyStateController` | Idle, Patrol | No | No |
| `MidEnemy` | `MidEnemyStateController` (solo en este proyecto) | Idle, Patrol, Chase | Sí (`OverlapCircleAll`) | No: solo lo persigue |
| `AdvancedEnemy` | `AdvancedEnemyStateController` | Idle, Patrol, Chase, Attack | Sí | Sí (`AdvancedEnemyAttack`, `swordDamage`) |

### Flujo de escenas
Build Settings de `all_units_project`: `MainMenuScene`, `GameOverScene`, `GameplayInterface`. Cada escena tiene un prefab `SceneController` y los botones llaman a `ChangeScene(string)` desde su OnClick (ver [09 · Interfaz en Unity](09-interfaz-unity.md)). `PlayerStats` también lo usa para ir a Game Over cuando se acaban las vidas.

```mermaid
flowchart LR
    M[MainMenuScene] -- start --> G[GameplayInterface]
    G -- "vidas agotadas (PlayerStats)" --> O[GameOverScene]
    G -- "pausa: MainMenu" --> M
    O -- restart --> G
    O -- menú --> M
```

> [!NOTE] Ampliación
> El destino exacto de cada botón (OnClick) está guardado en las escenas y no se ha podido verificar; el diagrama sigue los nombres de los botones (`start - button`, `restart - button`, `MainMenu - button`…).

## Ejemplo práctico 1: prototipo 2D con todas las unidades (2025-26)

Proyecto `_Prototipos/2025-26_all_units_project`. Settings: tag `Enemy`; layers `8:HealthBox`, `9:HitBox` (además de `Ground`, `Player`, `Enemy`); gravedad 2D personalizada; Input Manager antiguo para el juego e `InputSystemUIInputModule` en el EventSystem; Cinemachine para la cámara.

### Objetos de la escena
Escena `GameplayInterface`:
- **Terrain - grid** (Grid) → **Ground - tilemap** (layer Ground): Tilemap, TilemapRenderer, TilemapCollider2D, Rigidbody2D (Static), CompositeCollider2D. Ver [12 · Tilemap](12-tilemap.md).
- **DecorationLayers**: capas de sprites (`SkyLayer`, `ForestLayer_00/01/02`, `ForegroundLayer`, `DefaultLayer`) para el fondo y primer plano.
- **Platforms**: prefabs `FallingPlatform` (layer Ground): FallingPlatform (`vibrationAmplitude = 0.2`, `vibrationFrecuency = 80`, `vibrationDuration = 0.5`, `fallingSpeed = -6`, `fallingTime = 5`), BoxCollider2D, SetParentPlatform; `MovingPlatformSystem`: MovingPlatformSystem (`platformSpeed = 4`, `stopTime = 1`), Rigidbody2D (Kinematic), hijos `PointA`, `PointB` y `SimplePlatform_3x1` (BoxCollider2D + SetParentPlatform).
- **Collectables**: `Coin - 1` (Coin `value = 1`, CircleCollider2D Is Trigger, Particle System) y `Heal` (ApplyHeal `healValue = 25`, CircleCollider2D Is Trigger).
- **Hazards**: `Spike` (layer Ground): DamageCollision (`damage = 10`), PolygonCollider2D.
- **Checkpoints**: prefab `Checkpoint` (solo sprites y partículas; ver "Errores comunes").
- **Enemies**: 12 instancias de `AdvancedEnemy`.
- **Main Camera**: CinemachineBrain · **CinemachineCamera**: CinemachinePositionComposer (`CameraDistance = 10`, `TargetOffset.y = 0.98`, `Damping = 1,1,1`).
- **Canvas** → `PlayerUI` (retrato, `health-bar` con hijo `Fill` de Image Type Filled, `coins-bar` con el texto de monedas) y `PauseMenuScreen` (inactivo; botones Restart, MainMenu y Resume).
- **UIPlayerManager**: UIPlayer (`healthBar → Fill`, `coinText → coin - text`) · **UIGameplayManager**: UIGameplay (`pauseScreenObj → PauseMenuScreen`) · **SceneController** (prefab).
- **Level - Music**: AudioSource · **Level_design_example** (inactivo): dos imágenes de referencia de un nivel de plataformas (`_extras/levelDesign_00.png`, `levelDesign_01.png`).
- **Player** (prefab, ver abajo).

Prefabs que existen en el proyecto pero no se colocan en `GameplayInterface`: `BasicEnemy`, `MidEnemy`, `FallingSpikeSystem` (`fallingSpeed = 3`, `fallingTime = 5`), `SmashingStoneSystem` (`startMovingTime = 1`, `smashingSpeed = 10`, `returningSpeed = 2`, `vibrationAmplitude = 0.3`, `vibrationDuration = 1`; la piedra lleva DamageCollision `damage = 1000`), `Lava - Damage` (DamageZone `damage = 1000`), `ProgressiveDamageTrigger` (`damage = 5`, `damageDelay = 1`), `SimplePlatform_5x1` y `CrossPlatform_3x1` (con un componente de clase 251, PlatformEffector2D).

Escenas `MainMenuScene` (pantallas `TitleScreen`, `MainMenuScreen` con botones start/credits/exit y `CreditsScreen`; **UIMainMenuManager**: UIMainMenu) y `GameOverScene` (pantalla con botones center y restart).

### Construcción del Player
Prefab `Player` (tag Player, layer Player):
1. Raíz: **Rigidbody2D** con `Gravity Scale = 0` (la gravedad la calcula el script) y **CapsuleCollider2D**.
2. **PlayerMovement**: `movementSpeed = 6`, `acceleration = 50`, `deceleration = 25`, `gravityForce = -30`, `jumpForce = 13`, `jumpMultiplier = 1.6`, `maxJumps = 2`, `groundCheckRadius = 0.45`; `anim` y `playerSpriteTranform` → `Player_Animator`.
3. **PlayerStats**: `numberOfLifes = 3`, `gameOverSceneName = GameOverScene`, `maxHealth = 100`.
4. **PlayerAttack**: `anim → Player_Animator`, `mov → Player`, `damage = 30`.
5. Hijos: `HealthBox` (tag Player, layer HealthBox, BoxCollider2D: la caja que recibe golpes), `Player_Animator` (Animator con `Player_anim_controller`: parámetros `xAxis`, `isGrounded`, `Jump`, `Attack`) con `Player_Sprite` y `HitBox` (layer HitBox, BoxCollider2D Is Trigger: la zona de la espada), y `GroundCheck` (punto vacío a los pies).

### Scripts del jugador

#### `PlayerMovement.cs`
Movimiento de plataformas por velocidad calculada: aceleración/deceleración horizontal con `Mathf.MoveTowards`, gravedad propia, doble salto y salto largo manteniendo el botón. Es la evolución del script de [17 · Mecánicas: movimiento del jugador](17-movimiento-jugador.md); aquí se muestra desde `Update()` hasta `WallCheck()`; faltan las declaraciones de campos, `Start()` y `OnDrawGizmos()` (`Assets/Scripts/Player/PlayerMovement.cs`, 226 líneas).

```csharp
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

        //Animación de caminar y correr:
        anim.SetFloat("xAxis", Mathf.Abs(horizontalAxisInput));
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

            //Animación de salto
            anim.SetTrigger("Jump");
        }
    }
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

    // Colision ---------------
    private void GroundCheck()
    {
        isGrounded = Physics2D.OverlapCircle(groundCheck.position, groundCheckRadius, groundLayer);

        //Animacion de caer o "no caer"
        anim.SetBool("isGrounded", isGrounded);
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
    // ...
```

**Cómo funciona**
- `Update()` sigue siempre el mismo orden: leer inputs → comprobar suelo y pared → calcular y aplicar velocidad. Se mueve asignando `rb.linearVelocity` (API de Unity 6; en 2024-25 era `rb.velocity`).
- Horizontal: `Mathf.MoveTowards` acerca `horizontalSpeed` al objetivo (`movementSpeed * input`) a ritmo `actualAcceleration`, o a 0 con `actualDeceleration` al soltar. Si `WallCheck()` detecta pared, la velocidad se anula para no quedarse "pegado".
- `UpdateDirection()` voltea el sprite con `localScale` conservando el tamaño original (`Mathf.Abs(...localScale.x)`).
- Vertical: en el suelo se resetea `currentNumberOfJumps`. En el aire, mientras se mantiene `Jump` subiendo con el primer salto, la gravedad se divide por `jumpMultiplier` (salto más alto cuanto más se pulsa). `Mathf.Clamp(verticalSpeed, gravityForce, 100)` limita la velocidad de caída.
- `JumpBehaviour()` permite saltar en el suelo o mientras `currentNumberOfJumps < maxJumps` (doble salto).
- `ApplyBounceForce()` y `SetNewAcceleration()` son "ganchos" públicos para otras mecánicas (plataforma de rebote, superficie resbaladiza): el otro objeto llama a la función y el jugador cambia su propio estado.
- Las animaciones se mandan directamente al Animator (`xAxis`, `isGrounded`, `Jump`).

#### `PlayerStats.cs`
Vida, vidas, invencibilidad, checkpoint, monedas y llaves del jugador.

```csharp
using UnityEngine;

public class PlayerStats : MonoBehaviour
{
    [Header("Vida")]
    public int numberOfLifes = 3;
    public string gameOverSceneName = "GameOverScene";
    public int maxHealth = 100;
    public int currentHealth;
    private bool isInvincible;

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
    private void Update()
    {
        if (isInvincible) DeactvateInvincibility();
    }

    // --- VIDA ---
    public void TakeDamage(int damage)
    {
        if (isInvincible) return;

        currentHealth -= damage;
        currentHealth = Mathf.Clamp(currentHealth, 0, maxHealth);

        if (currentHealth <= 0)
        {
            if (numberOfLifes > 0)
            { 
                TeleportToCheckpoint();
                numberOfLifes--;
            }
            else
            {
                FindFirstObjectByType<SceneController>().ChangeScene(gameOverSceneName);
            }
        }

    }

    public void Heal(int amount)
    {
        currentHealth += amount;
        currentHealth = Mathf.Clamp(currentHealth, 0, maxHealth);
    }

    public void ActivateInvincibility()
    {
        isInvincible = true;
    }

    private float invincibilityTimer;
    private void DeactvateInvincibility()
    {
        invincibilityTimer += Time.deltaTime;
        if (invincibilityTimer > 0.5f)
        {
            isInvincible = false;
            invincibilityTimer = 0;
        }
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
        ActivateInvincibility();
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

**Cómo funciona**
- `Awake()` llena la vida y toma la posición inicial como primer checkpoint.
- `TakeDamage()` ignora el daño si el jugador es invencible, resta y limita con `Mathf.Clamp`. Al llegar a 0: si quedan vidas, vuelve al checkpoint y gasta una; si no, busca el `SceneController` con `FindFirstObjectByType` y carga `gameOverSceneName`.
- `TeleportToCheckpoint()` recupera la vida y activa la invencibilidad; `Update()` la desactiva tras 0.5 s (`DeactvateInvincibility`), para que la trampa que lo mató no le quite vida nada más reaparecer.
- Monedas y llaves son privadas: se modifican con `AddCoins`/`AddKey`/`UseKey` y se leen con `GetCoins`/`GetKeys`. Las llaves no se usan en este proyecto (preparadas para una puerta).

#### `PlayerAttack.cs`
Ataque cuerpo a cuerpo con la tecla K.

```csharp
using UnityEngine;
using static UnityEngine.GraphicsBuffer;

public class PlayerAttack : MonoBehaviour
{
    public Animator anim;
    public PlayerMovement mov;

    public float damage;

    private bool attackInput;

    private void Update()
    {
        // Inputs + Anim
        attackInput = Input.GetKeyDown(KeyCode.K);

        if (attackInput)
        {
            anim.SetTrigger("Attack");
        }
    }

    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.tag == "Enemy")
        {
            AdvancedEnemyData enemy = collision.GetComponentInParent<AdvancedEnemyData>();
            enemy.UpdateEnemyHealth(-damage);
        }
    }
}
```

`Update()` solo dispara el trigger `Attack` del Animator. El daño lo hace `OnTriggerEnter2D`: el `HitBox` (trigger) es hijo del Player y, como el Rigidbody2D está en la raíz, sus contactos llegan a este script. Si toca algo con tag `Enemy` (la `HealthBox` del enemigo), sube con `GetComponentInParent` hasta `AdvancedEnemyData` y le resta vida (`-damage`). El ataque con hitbox se trata en [19 · Animación (y ataque)](19-animacion.md).

### Interactuables y trampas

#### `Coin.cs`, `ApplyHeal.cs` y `Checkpoint.cs`
Los tres siguen el patrón del apartado de teoría; solo cambia la función a la que llaman.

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

```csharp
using UnityEngine;

public class ApplyHeal : MonoBehaviour
{
    public int healValue;

    private void OnTriggerEnter2D(Collider2D collision)
    {
        // 1. Buscar el collider del player - por tag
        //if(collision.tag == "Player")
        if(collision.CompareTag("Player"))
        {
            // 2. Busco en las collisions --> PlayerStats
            PlayerStats player = collision.GetComponent<PlayerStats>();
            if(player != null)
            {
                // 3.Aplicar "curación de vida"
                player.Heal(healValue);

                // Instantiate

                // 4. Eliminar objeto de la escena (luego vuelve a aparecer)
                Destroy(gameObject);
            }
        }
    }

}
```

```csharp
using UnityEngine;

public class Checkpoint : MonoBehaviour
{
    void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.CompareTag("Player"))
        {
            PlayerStats player = collision.GetComponent<PlayerStats>();
            if (player != null)
            {
                player.SetCheckpoint(transform.position + Vector3.up);
            }
        }
    }
}
```

`Checkpoint` guarda su posición más una unidad hacia arriba (`+ Vector3.up`) para que el jugador reaparezca encima del suelo.

#### `DamageZone.cs`, `DamageCollision.cs` y `ProgressiveDamageTrigger.cs`
Tres formas de hacer daño: al entrar en un trigger (lava), al chocar con un collider sólido (pinchos, piedra) y de forma continua mientras se está dentro.

```csharp
using UnityEngine;

public class DamageZone : MonoBehaviour
{
    public int damage = 10;

    void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.CompareTag("Player"))
        {
            PlayerStats player = collision.GetComponent<PlayerStats>();
            if (player != null)
            {
                player.TakeDamage(damage);
            }
        }
    }
}
```

`DamageCollision` es igual pero con `OnCollisionEnter2D(Collision2D collision)`: el objeto se obtiene con `collision.gameObject` (`collision.gameObject.CompareTag("Player")`, `collision.gameObject.GetComponent<PlayerStats>()`), porque `Collision2D` no es un `Collider2D`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class ProgressiveDamageTrigger : MonoBehaviour
{
    public int damage;

    public float damageDelay;
    private float damageTimer;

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
}
```

`OnTriggerStay2D` se ejecuta en cada paso de física mientras el jugador está dentro; el temporizador hace que el daño se aplique una vez cada `damageDelay` segundos.

#### `FallingPlatform.cs`
Plataforma que vibra al pisarla, cae y vuelve a su sitio.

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

**Cómo funciona**
- `OnCollisionEnter2D` solo arranca la secuencia si la plataforma está quieta (el `return` corta la función) y si el jugador está **por encima** (`transform.position.y < collision.transform.position.y`), así no se activa al tocarla por debajo o de lado.
- `Update()` ejecuta la fase activa: vibrar (senoidal en X durante `vibrationDuration`) y luego caer durante `fallingTime`; `ResetPlatform()` la devuelve a `startPosition`.
- La caída es `Vector3.up * fallingSpeed` con `fallingSpeed = -6` en el prefab.

> [!TIP] Alternativa (curso 2024-25)
> En `CEF_Recuperación` la línea de caída es `transform.position += Vector3.down * fallingSpeed * Time.deltaTime;`, con `fallingSpeed` positivo. Es la única diferencia entre las dos versiones.

#### `FallingSpikeSystem.cs`
Pincho que cae cuando el jugador pasa por debajo. Es el mismo código que `FallingPlatform` con tres cambios: mueve un hijo (`spike`) en lugar de a sí mismo, cae con `Vector3.down * fallingSpeed`, y se activa con `OnTriggerEnter2D` (el BoxCollider2D Is Trigger de la raíz del prefab hace de "sensor").

```csharp
    private void Start()
    {
        //Guardar la posición inicial del spike
        startPosition = spike.position;
    }
    // ...
    private void FallingBehaviour()
    {
        //Cae el spike
        spike.position += Vector3.down * fallingSpeed * Time.deltaTime;
    // ...
    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (isFalling || isVibrating)
        {
            return; //Corta la función en esta línea y no ejecuta lo que sigue
        }


        if (collision.gameObject.tag == "Player")
        {
            isVibrating = true;
            //colorPlatform.color = fallingColor;
        }
    }
}
```

#### `SmashingStoneSystem.cs`
Piedra que aplasta: vibra, baja rápido hasta `pointB`, vibra, sube despacio hasta `pointA` y repite.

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

**Cómo funciona**
- `Start()` deja preparada la primera vibración y la bajada (`isVibrating = true`, `isSmashing = true`).
- `Update()` espera `startMovingTime`; después vibra (posición **y** rotación con el mismo valor `x`) y, cuando acaba, baja (`SmashingBehaviour`) o sube (`ResetBehaviour`).
- Al llegar a cada punto se guarda la nueva `vibrationPosition`, se invierte `isSmashing`, se reactiva la vibración y se reinicia `movingTimer`.
- `damageCollider` solo está activo mientras baja: la piedra hace daño (con `DamageCollision`, `damage = 1000`) al aplastar, no al subir.

#### `MovingPlatformSystem.cs` y `SetParentPlatform.cs`
Plataforma que va y viene entre dos puntos, parándose `stopTime` segundos en cada extremo, y script que "lleva" al jugador encima.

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

- `MovingPlatformSystem` mueve el hijo `platform` con `Vector3.MoveTowards`; al llegar (`distance < 0.05f`) reinicia el temporizador y cambia el `target` al otro punto. Los puntos son objetos vacíos hermanos de la plataforma, así se pueden colocar en la escena.
- `SetParentPlatform` hace al jugador hijo de la plataforma con `SetParent(transform)` al aterrizar encima, y lo suelta con `SetParent(null)` al salir. Al ser hijo, se mueve con ella. La misma técnica aparece en [15 · Diseño de nivel](15-diseno-de-nivel.md).

### Enemigos
El código de `AdvancedEnemyStateController`, `AdvancedEnemyMovement`, `AdvancedEnemyAttack`, `AdvancedEnemyAnimations` y `AdvancedEnemyData` es el del proyecto `U06_Mecánicas/2024-25_U6_Enemy`: está documentado en [18 · IA de enemigo](18-ia-enemigo.md) (allí la base es `Enemy_v3`; esta versión corresponde a la variante de patrulla con `setDirection`). Lo que solo aporta este proyecto:

- **Valores** del prefab `AdvancedEnemy` (tag/layer Enemy): Rigidbody2D (`Gravity Scale = 4`), CapsuleCollider2D; AdvancedEnemyStateController (`currentState = Patrol`, `patrolSpeed = 3`, `chaseSpeed = 5`, `senseRadius = 3`, `searchTime = 2`, `attackDistance = 1.5`, `stopAtEdges = false`); AdvancedEnemyMovement (`acceleration = 50`, `deceleration = 50`, `gravityForce = -20`, `jumpForce = 8`, `groundCheckRadius = 0.44`); AdvancedEnemyAttack (`swordDamage = 45`); AdvancedEnemyData (`initialEnemyHealth = 100`). Hijos `HealthBox` (layer HealthBox), `SenseObj` (centro de detección), `GroundCheck` y `Enemy_Animator` (Animator + AdvancedEnemyAnimations) con `HitBox` (Is Trigger). La animación `Enemy_Attack` llama a `StopAttack` en su último fotograma (Animation Event).
- **`MidEnemyStateController`**: el nivel intermedio. Es `AdvancedEnemyStateController` sin el estado `Attack` ni la referencia a `AdvancedEnemyAttack`: detecta, persigue y, si pierde al jugador durante `searchTime`, vuelve a Idle. Su persecución queda así:

```csharp
    private void EnemyChase()
    {        
        //Calcular enemy position y distancia - Y será igual a 0, nos quedamos solo con la X
        Vector2 enemyPosition = transform.position.x * Vector2.right;
        Vector2 playerPosition = playerTransform.position.x * Vector2.right;

        float distance = Vector2.Distance(enemyPosition, playerPosition);

        setDirection = (int)Mathf.Sign(playerPosition.x - enemyPosition.x);

        if (!DetectPlayer())
        {
            searchTimeCount += Time.deltaTime;

            if(searchTimeCount > searchTime)
            {
                lastDirection = setDirection;
                setDirection = 0;
                idleTime = Random.Range(minTime, maxTime);
                ChangeState(States.Idle);

                searchTimeCount = 0;

                return;
            }
        }

        if ((WallDetector() || !FallDetector()) && !JumpDetector())
        {
            lastDirection = setDirection;
            setDirection = 0;
            idleTime = Random.Range(minTime, maxTime);
            ChangeState(States.Idle);
        }
    }
```

  En el prefab `MidEnemy`: `searchTime = 3`, `wallStopDistance = 1`, `jumpForce = 8`.
- **`BasicEnemyStateController`**: solo `Idle` y `Patrol` (sin `DetectPlayer`); en el prefab `BasicEnemy`, `stopAtEdges = true`, `jumpForce = 0` y alturas de salto a 0, así que nunca salta y se da la vuelta en los bordes.

### Interfaz

#### `UIPlayer.cs`
HUD: barra de vida y contador de monedas.

```csharp
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class UIPlayer : MonoBehaviour
{
    private PlayerStats player;

    public Image healthBar;
    public TextMeshProUGUI coinText;


    private void Start()
    {
        player = FindFirstObjectByType<PlayerStats>();
    }

    private void LateUpdate()
    {
        UpdateHealth();
        UpdateCoins();
    }

    private void UpdateHealth()
    {
        healthBar.fillAmount = (float) player.currentHealth/player.maxHealth;
    }

    private void UpdateCoins()
    {
        coinText.text = player.GetCoins().ToString();
    }
}
```

Busca el `PlayerStats` una vez en `Start()` y actualiza en `LateUpdate()`, cuando el jugador ya ha procesado el frame. La barra es una Image con **Image Type = Filled** (`Fill`): `fillAmount` va de 0 a 1, por eso se divide la vida actual entre la máxima con un cast a `float` (si no, la división entre `int` daría 0).

#### `UIGameplay.cs`
Menú de pausa con Escape o P.

```csharp
using UnityEngine;

public class UIGameplay : MonoBehaviour
{
    public GameObject pauseScreenObj;

    private void Awake()
    {
        Time.timeScale = 1f;
    }

    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.Escape) || Input.GetKeyDown(KeyCode.P))
        {
            PauseMenuBehaviour();
        }
    }

    private void SetPause(bool isPause)
    {
        if (isPause)
        {
            Time.timeScale = 0;
        }
        else
        {
            Time.timeScale = 1f;
        }
    }

    public void PauseMenuBehaviour()
    {
        pauseScreenObj.SetActive(!pauseScreenObj.activeSelf);

        //Sin exclamación - Cuando el menú esté abierto, se pausará el juego y lo contrario
        SetPause(pauseScreenObj.activeSelf);
    }
}
```

`PauseMenuBehaviour()` invierte el estado activo de la pantalla y pausa según el resultado: si la pantalla queda abierta, `Time.timeScale = 0`. Es pública para que el botón Resume la llame desde OnClick. `Awake()` deja `timeScale` a 1 por si se llega a la escena desde una pausa.

#### `UIMainMenu.cs` y `SceneController.cs`

```csharp
using UnityEngine;

public class UIMainMenu : MonoBehaviour
{
    public GameObject creditsScreenObj;
    public GameObject titleScreenObj;

    private void Start()
    {
        creditsScreenObj.SetActive(false);
    }
    public void OpenCreditsScreen() 
    {
        creditsScreenObj.SetActive(true);
    }
    public void CloseCreditsScreen()
    {
        creditsScreenObj.SetActive(false);
    }
    public void CloseTitleScreen()
    {
        titleScreenObj.SetActive(false);
    }
    public void ExitGame()
    {
        Debug.Log("Exit game");
        Application.Quit();
    }
}
```

```csharp
using UnityEngine;
using UnityEngine.SceneManagement;

public class SceneController : MonoBehaviour
{
    public void ChangeScene(string sceneName)
    {
        SceneManager.LoadScene(sceneName);
    }
}
```

`UIMainMenu` solo activa y desactiva pantallas del Canvas; el cambio de escena lo hace `SceneController.ChangeScene()` desde el OnClick de cada botón, pasando el nombre de la escena como texto (debe estar en Build Settings).

### Cómo funciona
1. **Awake**: `PlayerStats` llena la vida y guarda el checkpoint inicial; `UIGameplay` pone `timeScale = 1`; los controladores de enemigo cogen sus componentes.
2. **Start**: `PlayerMovement` fija la aceleración por defecto; plataformas y trampas guardan su posición; `UIPlayer` busca al jugador; los enemigos eligen su tiempo de Idle y velocidad.
3. **Update** (cada frame): input y movimiento del jugador; ataque (K); cerebro de cada enemigo → `UpdateInputs()` de su cuerpo; plataformas, pinchos y piedras avanzan su fase; pausa (Esc/P).
4. **Física**: los triggers y colisiones (`OnTriggerEnter2D`, `OnTriggerStay2D`, `OnCollisionEnter2D/Exit2D`) llaman a `PlayerStats`, al `AdvancedEnemyData` o emparentan al jugador.
5. **LateUpdate**: `UIPlayer` refresca barra de vida y monedas.
6. Sin vidas: `PlayerStats` → `SceneController.ChangeScene("GameOverScene")`.

## Ejemplo práctico 2: recuperación 2D (2024-25)

Proyecto `_Sin unidad/2024-25_CEF_Recuperación` (y `_v2`, con los mismos scripts). Input Manager antiguo, TextMeshPro, terreno con **SpriteShape** ([13 · SpriteShape](13-spriteshape.md)). Build Settings solo con `Gameplay`.

> [!NOTE]
> En las dos copias la carpeta `Assets/Prefabs` está vacía: las escenas referencian prefabs que no están, por eso no se pueden leer los valores de Player, monedas o plataformas. En `_v2`, `Gameplay` es la escena "de construcción": interfaz, cámara y objetos con sprite/Animator pero sin scripts (`Player`, `Enemy`, `Coin - 1/2/5`, `SimplePlatform_3x1`, `CrossPlatform_3x1`, `MovingPlatformSystem`, `BouncePlatform`, `FallingPlatform`, `Checkpoint`). En la v1 esa misma escena se llama `SpriteShape_gameplay` y `Gameplay` es la versión montada.

### Objetos de la escena (`Gameplay`, v1)
- **Main Camera**: CameraController (`cameraOffset = (0, 0, -9)`, `cameraSpeed = 5`, `firstLimitPoint → InitialPoint`, `lastLimitPoint → FinalPoint`).
- **Terrain**: tres SpriteShape (`Terrain_00`, `Terrain_00 (1)`, `Terrain_01`).
- **Hazards**: cinco `FallingSpikeSystem`, `ProgressiveDamageTrigger`, `Spike` · **SmashingStoneSystem** (`startMovingTime = 2`, `smashingSpeed = 10`, `returningSpeed = 2`, `vibrationAmplitude = 0.1`) con hijo `DamageCollider` (BoxCollider2D Is Trigger + DamageTrigger `damage = 1000`).
- **Interactable**: `Potion`, `DamageZone`, monedas `Coin - 1/2/5`, tres `Checkpoint`.
- **Platforms**: `FallingPlatform`, `SimplePlatform_3x1`, `SimplePlatform_5x1`, `CrossPlatform_3x1`, `SlipperySurface`, `BouncePlatform`, `MovingPlatformSystem`.
- Escenas `MainMenuScreen` (TitleScreen, MainMenuScreen, CreditsMenu) y `GameOver` (botones Restart y Menu).

Los scripts `FallingPlatform` (salvo la línea de caída), `MovingPlatformSystem`, `SetParentPlatform`, `FallingSpikeSystem`, `SmashingStoneSystem` y `ProgressiveDamageTrigger` son los mismos que en el ejemplo 1. Lo que cambia:

#### `PlayerStats.cs` (2024-25)
Versión anterior, con vida `float`, respawns contados y sin invencibilidad.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerStats : MonoBehaviour
{
    [Header("Player General Stats")]
    public float totalHealth;
    private float actualHealth;

    [Header("Coins Info")]
    private int numberOfCoins;

    [Header("Player Respawn Settings")]
    public int respawnTimes;
    private int respawnCount;
    private Vector3 startPosition;
    private Vector3 currentCheckpoint;

    private void Start()
    {
        ResetHealth();

        startPosition = transform.position;
        UpdateCheckpoint(startPosition);
    }

    //Health Management -----
    public void UpdateHealth(float value)
    {
        actualHealth += value;

        if (actualHealth <= 0)
        {
            if (respawnCount >= respawnTimes)
            {
                //Game Over
                FindObjectOfType<SceneController>().ChangeScene("GameOver"); //El nombre de la escena debe corresponder
            }
            //Respawn
            Respawn();
        }
    }
    private void ResetHealth()
    {
        actualHealth = totalHealth;
    }
    //Coins Management -----
    public void UpdateCoins(int value)
    {
        numberOfCoins += value;
    }
    public int GetNumberOfCoins() 
    {
        return numberOfCoins; 
    }
    //Respawn & Checkpoint Management -----
    public void UpdateCheckpoint(Vector3 newCheckpointPosition)
    {
        currentCheckpoint = newCheckpointPosition;
    }
    private void Respawn()
    {
        respawnCount++;
        transform.position = currentCheckpoint;
        ResetHealth();
    }

}
```

Una sola función `UpdateHealth(float value)` sirve para curar (valor positivo) y dañar (negativo), por eso `DamageTrigger` llama a `UpdateHealth(-damage)`. Cuando `respawnCount` llega a `respawnTimes` carga la escena `GameOver`; si no, `Respawn()` lleva al jugador al checkpoint y recupera la vida.

#### `CoinBehaviour.cs`, `CheckpointBehaviour.cs` y `DamageTrigger.cs`
Las mismas ideas que `Coin`, `Checkpoint` y `DamageZone`, sin comprobación de `null` y con `collision.tag ==`:

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CoinBehaviour : MonoBehaviour
{
    public int coinValue;

    private void OnTriggerEnter2D(Collider2D collision)
    {
        if(collision.tag == "Player")
        {
            PlayerStats stats = collision.GetComponent<PlayerStats>();
            stats.UpdateCoins(coinValue);

            Destroy(gameObject);
        }
    }
}
```

`CheckpointBehaviour` llama a `stats.UpdateCheckpoint(transform.position)` y `DamageTrigger` (con `public float damage`) a `stats.UpdateHealth(-damage)`.

#### `BouncePlatform.cs`
Plataforma de rebote: usa el "gancho" `ApplyBounceForce` del jugador.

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

En el `PlayerMovement` de 2024-25, `ApplyBounceForce` además suma un salto (`currentNumberOfJumps++;` antes de `verticalSpeed = bounceForce;`).

> [!TIP] Alternativa: `PlayerMovement` (curso 2024-25)
> Misma lógica que el de 2025-26 con estas diferencias: las animaciones pasan por un script `PlayerAnimations` (`animations = GetComponentInChildren<PlayerAnimations>();` en `Start()` y `animations.SetMovementAnimations(Mathf.Abs(horizontalSpeed));`), la velocidad máxima se llama `totalSpeed`, se usa `rb.velocity`, el volteo es `spriteObject.localScale = new Vector3(faceDirection, 1, 1);` y no existe `SetNewAcceleration` (superficie resbaladiza).

#### `CameraController.cs`
Cámara que sigue al jugador con suavizado y no sale de una zona delimitada por dos puntos.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CameraController : MonoBehaviour
{
    [Header("Camera Settings")]
    public Transform playerTransform;
    public Vector3 cameraOffset;
    public float cameraSpeed = 5;

    [Header("Camera Limit Zone")]
    public Transform firstLimitPoint;
    public Transform lastLimitPoint;

    [Header("Limit Gizmos Settings")]
    public bool viewLimitZone;
    public Color gizmosLimitZoneColor;


    private void FixedUpdate()
    {
        UpdateCameraPosition();
    }

    private void UpdateCameraPosition()
    {
        Vector3 target = playerTransform.position + cameraOffset;

        //Velocidad constante
        //transform.position = Vector3.MoveTowards(transform.position, target, cameraSpeed * Time.deltaTime);

        //Velocidad suavizada
        //transform.position = Vector3.Lerp(transform.position, target, cameraSpeed * Time.deltaTime);
        
        Vector3 followPosition = Vector3.Slerp(transform.position, target, cameraSpeed * Time.deltaTime);

        float horizontalLimit = Mathf.Clamp(followPosition.x, firstLimitPoint.position.x, lastLimitPoint.position.x);
        float verticalLimit = Mathf.Clamp(followPosition.y, firstLimitPoint.position.y, lastLimitPoint.position.y);

        transform.position = new Vector3(horizontalLimit, verticalLimit, followPosition.z);
    }



    private void OnDrawGizmos()
    {
        if (viewLimitZone)
        {
            Gizmos.color = gizmosLimitZoneColor;

            Vector3 size = lastLimitPoint.position - firstLimitPoint.position;
            Vector3 center = firstLimitPoint.position + size / 2;
            Gizmos.DrawCube(center, size);
        }
    }
}
```

- Se ejecuta en `FixedUpdate()`, al ritmo de la física del jugador, para evitar tirones.
- El objetivo es la posición del jugador más `cameraOffset` (la Z negativa aleja la cámara). Los comentarios muestran las tres opciones: `MoveTowards` (velocidad constante), `Lerp` y `Slerp` (suavizadas); se usa `Slerp`.
- `Mathf.Clamp` limita X e Y entre `firstLimitPoint` y `lastLimitPoint`, así la cámara no enseña lo que hay fuera del nivel.
- `OnDrawGizmos()` dibuja la zona límite como un cubo de color en la vista Scene si `viewLimitZone` está activo.

En 2025-26 este papel lo hace Cinemachine (CinemachineCamera + Position Composer).

#### `EnemyStateController.cs` y `EnemyMovement.cs`: patrulla hacia un objetivo
Enemigo de "baja inteligencia" (Idle/Patrol) con otro enfoque de patrulla: en vez de caminar hasta chocar, elige un punto aleatorio dentro de `patrolRange` alrededor de su posición inicial y camina hasta él.

```csharp
    private bool StopMovementTrigger()
    {
        if ((WallDetector() || !FallDetector()) && !JumpDetector()) return true;
        else return false;

    }

    // Idle Behaviour ---------------------------------------
    private void SetIdleState()
    {
        idleTimeCount = 0;

        idleTime = Random.Range(minTime, maxTime);
        enemyMovement.ChangeSpeed(0);
        ChangeState(States.Idle);
    }
    private void EnemyIdle()
    {
        idleTimeCount += Time.deltaTime;

        if (idleTimeCount > idleTime)
        {
            SetPatrolState();
            return;
        }

    }

    // Patrol Behaviour ---------------------------------------
    private void SetPatrolState()
    {
        enemyMovement.ChangeSpeed(patrolSpeed);
        enemyMovement.SetTarget(patrolRange);

        ChangeState(States.Patrol);
    }
    private void EnemyPatrol()
    {
        if (StopMovementTrigger() || enemyMovement.GetDistance() < 0.1f)
        {
            SetIdleState();
            return;
        }

        enemyMovement.SetJumpTrigger(JumpDetector());
    }

```

```csharp
    public void SetTarget(float rangeValue)
    {
        float randomRange = Random.Range(-rangeValue, rangeValue);
        target = startPosition + Vector3.right * randomRange;

        horizontalAxisInput = 1 * Mathf.Sign(target.x - transform.position.x);
    }
    public void SetTargetToPlayer(Transform player)
    {
        target = player.position;

        horizontalAxisInput = 1 * Mathf.Sign(target.x - transform.position.x);
    }
    public float GetDistance()
    {
        Vector3 enemy = transform.position.x * Vector3.right;
        Vector3 destination = target.x * Vector3.right;

        float distance = Vector3.Distance(enemy, destination);
        return distance;
    }
```

- `SetPatrolState()` fija velocidad y objetivo; `SetTarget()` calcula un X aleatorio entre `-rangeValue` y `rangeValue` respecto a `startPosition` y pone la dirección con `Mathf.Sign`.
- `EnemyPatrol()` vuelve a Idle si hay pared o caída sin salto posible (`StopMovementTrigger()`) **o** si ya ha llegado (`GetDistance() < 0.1f`, medido solo en X).
- `SetIdleState()` para al enemigo (`ChangeSpeed(0)`) durante un tiempo aleatorio.
- Los raycasts usan `enemyMovement.GetFaceDirection()` en lugar de `setDirection`. `EnemyMovement` también tiene `SetTargetToPlayer()`, preparado para perseguir, que este controlador no usa. `OnDrawGizmosSelected()` dibuja `patrolRange` solo fuera del modo Play.

Es el mismo enfoque que el `Enemy_v3` de [18 · IA de enemigo](18-ia-enemigo.md). `EnemyStats` es idéntico a `AdvancedEnemyData` y `EnemyAnimations` envía `HorizontalSpeed`, `isGrounded` y `jump` al Animator.

#### `UIGameplayController.cs`, `UIMenuController.cs` y `UIGameOverController.cs`

```csharp
using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class UIGameplayController : MonoBehaviour
{
    public GameObject pauseMenuScreen;

    [Header("Player")]
    public PlayerStats playerStats;
    public TextMeshProUGUI coins;
    public TextMeshProUGUI lifes;
    //public AudioSource gameMusic;

    private void Start()
    {
        ClosePauseMenuScreen();
    }

    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.Escape))
        {
            bool isActivePauseMenu = pauseMenuScreen.activeSelf;

            if (isActivePauseMenu)
            {
                ClosePauseMenuScreen();
            }
            else
            {
                OpenPauseMenuScreen();
            }
        }
    }
    private void LateUpdate()
    {
        UpdatePlayerStats();
    }


    private void UpdatePlayerStats()
    {
        coins.text = playerStats.GetNumberOfCoins().ToString();
        lifes.text = playerStats.respawnTimes.ToString();
    }
    public void OpenPauseMenuScreen()
    {
        pauseMenuScreen.SetActive(true);
        Time.timeScale = 0f;
        //gameMusic.volume = 0.2f;
    }
    public void ClosePauseMenuScreen()
    {
        pauseMenuScreen.SetActive(false);
        Time.timeScale = 1.0f;
        //gameMusic.volume = 1;
    }
}
```

- Pausa con Escape abriendo/cerrando `pauseMenuScreen` y cambiando `Time.timeScale`; `Start()` cierra la pausa al empezar.
- `LateUpdate()` escribe en dos textos TMP las monedas (`GetNumberOfCoins()`) y `respawnTimes`. Aquí la referencia a `PlayerStats` se asigna en el Inspector; en 2025-26 se busca con `FindFirstObjectByType`.
- `UIMenuController` equivale a `UIMainMenu` (`CloseTitleScreen()`, `SetCreditsScreenActive(bool)`, `CloseGame()`). `UIGameOverController` espera `timeMax` segundos tras `playerIsDead` y recarga `Gameplay`. Los tres se explican en [09 · Interfaz en Unity](09-interfaz-unity.md).

## Ejemplo práctico 3: proyecto 3D del primer trimestre (2025-26)

Proyecto `_General/2025-26_EF_1erTri`: nivel 3D construido con prefabs de ladrillos (`Brick_A` … `Brick_H`, layer Ground, con MeshCollider o BoxCollider) sobre un Terrain. El objetivo: recoger las monedas para que se abra la puerta.

### Objetos de la escena (`EF_Base`)
- **Player** (tag Player): PlayerLocomotion (`movementSpeed = 6`, `rotationSpeed = 20`, `jumpForce = 8`, `gravityForce = -30`), Rigidbody (Is Kinematic, sin gravedad), CapsuleCollider; hijo `Player_obj` (modelo `Robot` con SkinnedMeshRenderer): Animator (`PlayerAnimatorController`: `ActualSpeed`, `IsGrounded`, `Jump`), PlayerAnimation, PlayerEffects (`jumpAudioClip = Jump_sfx`, `stepAudioClip = Step_sfx`) y un AudioSource.
- **Main Camera**: CinemachineBrain · **ThirdPersonCamera**: cámara FreeLook de Cinemachine (`Follow`/`LookAt → Player`, rigs Top/Middle/Bottom). Ver [07 · Elementos de un videojuego](07-elementos-videojuego.md).
- **GameManager**: GameManager (`frameRate = 60`).
- **Coins**: dos `Coin` (CoinBehaviour, BoxCollider Is Trigger; hijo con Animator) · **Door**: DoorBehaviour (`requieredCoins = 2`, `doorObj → Door_obj`), BoxCollider Is Trigger.
- Prefab `PlatformSystem_prefab` (NormalPlatformSystem `platfromSpeed = 1`; `Normal_Platform` con BoxCollider, SetPlatformParent y Rigidbody Kinematic): existe, pero el grupo `Platforms` de la escena está vacío.

### Scripts

#### `PlayerLocomotion.cs`
Movimiento 3D en tercera persona, relativo a la cámara, con Rigidbody kinematic (`Assets/Scripts/Player/PlayerLocomotion.cs`, 256 líneas; partes principales).

```csharp
    private void Awake()
    {
        rb = GetComponent<Rigidbody>();
        animator = GetComponentInChildren<PlayerAnimation>();
        animator.GetAnimationComponents();
    }

    private void Start()
    {
        cameraObject = Camera.main.transform;
    }
    private void Update()
    {
        InputController();

        if (stopPlayer) return;
        HandleJump();

        HandleAnimations();
    }
    private void FixedUpdate()
    {
        float delta = Time.fixedDeltaTime;

        if (stopPlayer) return;

        HandleGroundCollision(delta);
        HandleWallsCollision();

        HandleGravity(delta);

        HandleMovement(delta);
        HandleRotation(delta);
    }
    public void InputController()
    {
        hAxisInput = Input.GetAxisRaw("Horizontal");
        vAxisInput = Input.GetAxisRaw("Vertical");
        axisInputAmount = Mathf.Clamp01(Mathf.Abs(hAxisInput) + Mathf.Abs(vAxisInput));
        jumpInput = Input.GetButtonDown("Jump");
    }
    public void HandleAnimations()
    {
        animator.AnimatorMovementValues(axisInputAmount);
        if (jumpInput) animator.AnimatorJumpTrigger();
        animator.AnimatorGroundValues(isGrounded);
    }
    public void HandleMovement(float delta)
    {
        float xAxis = hAxisInput;
        float zAxis = vAxisInput;
        float inputValue = axisInputAmount;

        moveDirection = cameraObject.forward * zAxis + cameraObject.right * xAxis;
        moveDirection.Normalize();
        moveDirection.y = 0;

        actualSpeed = movementSpeed;

        if (isWallCollision) actualSpeed = 0;


        Vector3 verticalVelocity = Vector3.up * verticalSpeed;
        Vector3 horizontalVelocity = moveDirection * actualSpeed * inputValue;

        Vector3 movementVelocity = horizontalVelocity + verticalVelocity;

        if (isOnPlatform)
        {
            transform.position += movementVelocity * delta;
            return;
        }

        rb.position += movementVelocity * delta;
    }
    public void HandleRotation(float delta)
    {
        Vector3 targetDir;
        actualRotationSpeed = rotationSpeed;


        targetDir = moveDirection;
        if (targetDir == Vector3.zero) targetDir = transform.forward;


        Quaternion lookRotation = Quaternion.LookRotation(targetDir);
        Quaternion targetRotation = Quaternion.Slerp(transform.rotation, lookRotation, actualRotationSpeed * delta);

        if (isOnPlatform)
        {
            transform.rotation = targetRotation;
            return;
        }

        rb.rotation = targetRotation;
    }
    public void HandleGravity(float delta)
    {
        if (isGrounded && verticalSpeed < 0.1f)
        {
            verticalSpeed = 0;
        }
        else if (!isGrounded)
        {
            verticalSpeed += gravityForce * delta;
        }

        verticalSpeed = Mathf.Clamp(verticalSpeed, gravityForce, jumpForce);
    }
    public void HandleJump()
    {
        if (jumpInput && isGrounded)
        {
            verticalSpeed = jumpForce;
        }
    }
    // ...
```

**Cómo funciona**
- `Update()` lee inputs, el salto y las animaciones; `FixedUpdate()` hace colisiones, gravedad, movimiento y rotación con `Time.fixedDeltaTime`.
- `HandleMovement()`: la dirección se calcula con los ejes de la **cámara** (`cameraObject.forward * zAxis + cameraObject.right * xAxis`), se normaliza y se aplana (`y = 0`). Como el Rigidbody es kinematic, se mueve sumando a `rb.position`; si está en una plataforma (`isOnPlatform`) mueve `transform.position`, porque es hijo de ella.
- `HandleRotation()` gira hacia la dirección de movimiento con `Quaternion.LookRotation` + `Quaternion.Slerp`.
- `HandleGravity()` acumula `gravityForce` en el aire y la limita entre `gravityForce` y `jumpForce`.
- `HandleGroundCollision()` (no mostrado): `Physics.CheckSphere` a los pies para `isGrounded` y un `Physics.Raycast` hacia abajo, algo adelantado en la dirección de movimiento, para subir escalones de menos de `maxStepHeight` ajustando la altura con `Slerp`.
- `HandleWallsCollision()` (no mostrado): tres raycasts (frente, frente-izquierda, frente-derecha) a dos alturas; si alguno toca la layer Ground, `isWallCollision = true` y la velocidad pasa a 0.

#### `CoinBehaviour.cs` y `DoorBehaviour.cs`
Las monedas no van al jugador, sino a la puerta: cada moneda suma una y, con todas, la puerta se abre al tocarla.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CoinBehaviour : MonoBehaviour
{
    private void OnTriggerEnter(Collider other)
    {
        if(other.tag == "Player")
        {
            DoorBehaviour door = FindObjectOfType<DoorBehaviour>();
            door.AddOneCoin();
            Destroy(gameObject);
        }
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class DoorBehaviour : MonoBehaviour
{
    public int requieredCoins=2;
    private int actualCoins;

    private bool activateDoor;
    public Transform doorObj;
    Vector3 newLocalPosition;

    private void Start()
    {
        newLocalPosition = doorObj.position + Vector3.up * 3;
    }
    private void Update()
    {
        if(activateDoor) MoveDoor();
    }

    public void AddOneCoin()
    {
        actualCoins++;
    }

    private void MoveDoor()
    {
        doorObj.position = Vector3.MoveTowards(doorObj.position, newLocalPosition, 2 * Time.deltaTime);

        float dist = Vector3.Distance(doorObj.position, newLocalPosition);
        if (dist < 0.1)
        {
            activateDoor = false;
            return;
        }
    }


    private void OnTriggerEnter(Collider other)
    {
        if(other.tag == "Player")
        {
            if(actualCoins == requieredCoins)
            {
                activateDoor = true;
            }
            else
            {
                other.transform.position = new Vector3(0, 3, -35); // Punto inicial
            }
        }
    }
}
```

- Son versiones 3D: `OnTriggerEnter(Collider other)` en lugar de `OnTriggerEnter2D`.
- `CoinBehaviour` busca la puerta con `FindObjectOfType<DoorBehaviour>()` y llama a `AddOneCoin()`.
- `DoorBehaviour.Start()` calcula el destino (3 unidades por encima). Al tocar la puerta con todas las monedas, `activateDoor` hace que `Update()` la suba con `MoveTowards` hasta llegar; si faltan, el jugador vuelve al punto inicial `(0, 3, -35)`.

#### `NormalPlatformSystem.cs` y `SetPlatformParent.cs`
Plataforma móvil 3D y emparentado del jugador, con triggers.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class NormalPlatformSystem : MonoBehaviour
{
    [Header("Platform Object")]
    [SerializeField] Transform platform;

    [Header("Speed Settings")]
    [SerializeField] float platfromSpeed = 1;

    [Header("Set Point")]
    public Transform startingPoint;
    public Transform endingPoint;
    private Vector3 target;

    private void Start()
    {
        target = endingPoint.position;
    }

    private void Update()
    {
        PlatformMovement();
    }

    private void PlatformMovement()
    {
        float distance = Vector3.Distance(platform.position, target);

        if (distance < 0.05f && target == endingPoint.position) 
            target = startingPoint.position;
        else if (distance < 0.05f && target == startingPoint.position) 
            target = endingPoint.position;


        platform.position = Vector3.MoveTowards(platform.position, target, platfromSpeed * Time.fixedDeltaTime);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SetPlatformParent : MonoBehaviour
{
    private void OnTriggerEnter(Collider  collision)
    {
        Debug.Log(collision.gameObject.name);
        if (collision.transform.tag == "Player")
        {
            PlayerLocomotion player = collision.transform.GetComponentInParent<PlayerLocomotion>();

            if (player.isGrounded && player.transform.position.y > transform.position.y)
            {
                player.isOnPlatform = true;
                collision.transform.SetParent(transform);
            }
        }
    }
    private void OnTriggerExit(Collider collision)
    {
        if (collision.transform.tag == "Player")
        {
            PlayerLocomotion player = collision.transform.GetComponentInParent<PlayerLocomotion>();
            player.isOnPlatform = false;

            collision.transform.SetParent(null);
        }
    }
}
```

- `NormalPlatformSystem` es `MovingPlatformSystem` sin pausa en los extremos y con `[SerializeField]` en los campos privados. Usa `Time.fixedDeltaTime` dentro de `Update()`.
- `SetPlatformParent` usa `OnTriggerEnter/Exit`; solo emparenta si el jugador está en el suelo y por encima, y activa `isOnPlatform` en `PlayerLocomotion` para que este mueva el `transform` en vez del Rigidbody.

#### `PlayerAnimation.cs`, `PlayerEffects.cs` y `GameManager.cs`

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerAnimation : MonoBehaviour
{
    Animator animator;

    public void GetAnimationComponents()
    {
        animator = GetComponent<Animator>();
    }

    public void AnimatorMovementValues(float moveAmount)
    {
        animator.SetFloat("ActualSpeed", moveAmount);
    }
    public void AnimatorJumpTrigger()
    {
        animator.SetTrigger("Jump");
    }
    public void AnimatorGroundValues(bool isGrounded)
    {
        animator.SetBool("IsGrounded", isGrounded);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerEffects : MonoBehaviour
{
    [Header("Audio Settings")]
    [Header("Audio Source Location")]
    public AudioSource audioSource;

    [Header("Audio Clips")]
    public AudioClip jumpAudioClip;
    public AudioClip stepAudioClip;

    public void PlayJumpEffect()
    {
        audioSource.PlayOneShot(jumpAudioClip);
    }
    public void PlayStepEffect()
    {
        audioSource.PlayOneShot(stepAudioClip);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class GameManager : MonoBehaviour
{
    public int frameRate = 60;
    private void Awake()
    {
        SetFrameRate();
    }

    //Configura el frame rate del juego
    private void SetFrameRate()
    {
        Application.targetFrameRate = frameRate;
    }

    //Activar la pausa
    public void SetPause(bool activatePause)
    {
        if (activatePause) Time.timeScale = 1;
        else Time.timeScale = 0;
    }
}
```

- `PlayerAnimation` no tiene `Awake()`: `PlayerLocomotion.Awake()` llama a `GetAnimationComponents()` para que el Animator esté listo antes de usarlo.
- `PlayerEffects` no se llama desde ningún script: sus funciones las disparan **Animation Events** (`PlayStepEffect` dos veces en `Run.anim`, `PlayJumpEffect` en `Jump.anim`), así el sonido de los pasos coincide con la animación. Ver [19 · Animación (y ataque)](19-animacion.md).
- `GameManager` fija `Application.targetFrameRate` en `Awake()`.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| `PlayerStats` centralizado | Un script guarda vida, vidas, monedas y checkpoint; los demás objetos solo llaman a sus funciones públicas. |
| Función "gancho" | Función pública del jugador (`ApplyBounceForce`, `SetNewAcceleration`) para que otro objeto modifique su movimiento sin tocar sus variables. |
| Interactuable | Objeto con collider (Is Trigger o sólido) que filtra al Player por tag, obtiene `PlayerStats` y aplica su efecto. |
| `OnTriggerStay2D` | Mensaje que se repite mientras un collider sigue dentro del trigger; con un temporizador sirve para daño progresivo. |
| Invencibilidad temporal | `isInvincible` durante 0.5 s tras reaparecer para no encadenar daños. |
| Vibración senoidal | `amplitud * Mathf.Sin(frecuencia * Time.time)` sumada a la posición inicial antes de caer o aplastar. |
| `SetParent` | Hace al jugador hijo de la plataforma para que se mueva con ella; `SetParent(null)` lo suelta. |
| Niveles de IA | Mismo cuerpo de enemigo con tres cerebros: Basic (Idle/Patrol), Mid (+Chase), Advanced (+Attack). |
| Image Filled | Tipo de Image cuyo `fillAmount` (0–1) se usa como barra de vida. |
| Movimiento relativo a la cámara | En 3D, la dirección del input se calcula con `camera.forward` y `camera.right`. |

## Errores comunes
> [!NOTE] Ampliación
> Los proyectos no traen lista de errores; estos son problemas que se ven al leer el código y la configuración.

- **Checkpoints sin script (2025-26):** el prefab `Checkpoint` solo tiene sprites y partículas; `Checkpoint.cs` no está asignado a ningún objeto, así que el jugador siempre reaparece en la posición inicial.
- **`groundCheck` sin asignar en el prefab `Player` (2025-26):** aparece como `none`; si la instancia de la escena no lo sobrescribe, `GroundCheck()` y `OnDrawGizmos()` lanzan `NullReferenceException`. Hay que arrastrar el hijo `GroundCheck`.
- **Game Over y respawn a la vez (`PlayerStats` 2024-25):** tras `ChangeScene("GameOver")` no hay `return` ni `else`, así que también se ejecuta `Respawn()`.
- **Moneda que no se recoge con la `HealthBox`:** si el collider que entra es el hijo `HealthBox` (también tag Player), `GetComponent<PlayerStats>()` devuelve `null`; la comprobación `!= null` de 2025-26 evita el error, y `GetComponentInParent` (como en `AdvancedEnemyAttack`) lo resolvería.
- **Pausa invertida (`GameManager` de `EF_1erTri`):** `SetPause(true)` pone `Time.timeScale = 1` y `SetPause(false)` lo pone a 0.
- **`UIGameOverController` (2024-25):** ningún script pone `playerIsDead = true`, así que nunca recarga la escena.
- **`AdvancedEnemyAnimations` en el Player (2025-26):** `Player_Animator` lleva el script de animaciones del enemigo; no se usa (`PlayerMovement` habla directamente con el Animator) y su `enemyAttack` sería `null`.
- **`tag ==` en lugar de `CompareTag`:** los scripts de 2024-25, `SetParentPlatform`, `FallingPlatform`, las trampas y la IA siguen usando `collision.tag == "Player"`; `CompareTag` es la forma recomendada, como ya hacen `Coin`, `ApplyHeal`, `Checkpoint` y `DamageZone`.
