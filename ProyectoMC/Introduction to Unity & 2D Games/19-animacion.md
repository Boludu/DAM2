# 19 · Animación (y ataque)

> **Fuentes:** presentaciones `U08_Animación/2025-26_Unidad 8_ Animación.pptx` y `U09_Animación/2022-23_Unidad 9_ Animación.pptx` · proyectos `U07_Animation&Attack/2024-25_U7_Animation&Attack_v3` (y `…`, `…_v2`, `…_hook`), `U09_Animación/2022-23_U9_Animation`, `U09_Animación/2021-22_U9_Animator` · Unity 2022.3.47f1 (2024-25), 2021.3.21f1 (2022-23), 2020.3.30f1 (2021-22)
> **Versiones:** teoría: las presentaciones de 2022-23 y 2025-26 tienen el mismo texto (solo cambian las capturas), se usan las imágenes de 2025-26 · código: base 2024-25 `_v3` (el más completo: parámetros del Animator encapsulados en `PlayerAnimation`, ataque y disparo lanzados por Animation Events, sonidos por eventos, daño con hitboxes) · `_v2`: idéntico a `_v3` · 2024-25 primera versión: igual sin disparo · añadido de 2024-25 `_hook`: gancho con LineRenderer · añadido de 2022-23: ataque cuerpo a cuerpo con evento que alterna el estado, cañón 3D con partículas y sonido por evento · añadido de 2021-22: cañón 2D con carga (`Intensity`) y animación de interfaz
> **Anterior:** [18 · IA de enemigo](18-ia-enemigo.md) · **Siguiente:** [20 · Proyectos de evaluación y prototipos](20-proyectos-evaluacion.md)

## Objetivos
- Distinguir los tipos de animación de un videojuego (Rigidbody/físicas, sprite, esqueleto, blend shapes, VFX, programación).
- Crear clips en la ventana **Animation**, animar cualquier propiedad y añadir **Animation Events**.
- Configurar un **Animator Controller**: estados, estado por defecto, parámetros y transiciones (Has Exit Time, Conditions).
- Actualizar los parámetros del Animator desde código con `SetFloat`, `SetBool`, `SetInteger` y `SetTrigger`.
- Sincronizar la jugabilidad con la animación: bloquear el movimiento durante el ataque, disparar o reproducir sonidos en un frame concreto.

## Teoría

### Animación en videojuegos
La animación siempre ha estado presente en los videojuegos y se le han ido sumando técnicas. El tipo de animación que se use depende de:
- el tipo de videojuego (2D o 3D),
- el rendimiento de la consola,
- la optimización,
- el estilo artístico,
- las habilidades del desarrollador.

### Tipos de animación

| Tipo | Cómo funciona | Ejemplos / notas |
| --- | --- | --- |
| **Rigidbody** | Secuencias predefinidas, fuerzas o colisiones. Afecta al Transform, sigue unos parámetros y modifica o es modificado por el entorno. | Objeto siguiendo una trayectoria, componentes *joint*, objetos afectados por la gravedad o por colisiones. |
| **Físicas** | Modifican dinámicamente el entorno o la geometría de un objeto. Afectan a objetos con Rigidbody y definen la fuerza que actúa sobre el collider afectado. | Destrucción, explosiones. |
| **Sprite** | Secuencia de imágenes. Se usa desde los inicios y es la más rápida de hacer. | Animaciones 3D prerenderizadas aplicadas como sprites, incluso *stop motion*. |
| **Esqueleto (rig)** | Modifica posición, rotación y escala y también la mesh. Da más control sobre deformaciones. | En Unity también se aplica al 2D. Con controladores **IK** la interacción con el entorno es más realista. |
| **Blend shapes** | Deforman la geometría de forma controlada y predefinida según uno o varios parámetros. | Expresiones faciales. |
| **VFX** | Partículas y shaders. Las partículas se generan en el entorno a partir de parámetros y pueden verse afectadas por las físicas; los shaders actúan sobre el material y pueden deformarlo. | Humo, fuego, agua. |
| **Programación** | Toda animación ejecutada por código. No necesita motor de físicas; suele simular movimiento y rotación. Es fácil de ajustar al juego. | Objetos que giran, flotan o se desplazan. |

Los ejemplos del curso usan varias a la vez: el personaje 2D de 2022-23 y 2024-25 está animado por **esqueleto** (sprites separados por huesos: torso, muslos, brazos…), el humo del cañón es **VFX** (ParticleSystem) y la bala se mueve por **programación** (2024-25) o por **Rigidbody** (2021-22 y 2022-23).

### Animación en Unity
Unity tiene herramientas para cualquiera de los tipos anteriores. El tema se centra en el componente principal, el **Animator** con su **Animator Controller**, y en las dos ventanas con las que se crean y configuran las animaciones: **Animation** y **Animator**.

### Ventana Animation: clips, propiedades y eventos
- Crea y edita animaciones de objetos de la escena. El objeto debe tener un **Animator Controller** y estar seleccionado para acceder a las funciones.
- El botón rojo (grabar) permite modificar cada frame en tiempo real: lo que se cambia en el Inspector queda como keyframe.
- Al crear una animación se genera un **clip** (`.anim`).
- Los frames aparecen en el *timeline* de Animation. Se pueden animar **todas las propiedades**, no solo posición, rotación y escala: **Add Property** muestra todas las que se pueden modificar, que dependen de los componentes del objeto que tiene el Animator (y de sus hijos).

![Ventana Animation con un clip de esqueleto: cada fila es una propiedad animada y cada rombo un keyframe](img/19/ventana-animation.jpg)

**Animation Events** (eventos):
- Se añaden en la parte superior del timeline.
- Permiten elegir en el Inspector una **función pública** y ejecutarla en ese frame.
- Aparecen las funciones de los scripts que estén en el mismo objeto que el Animator Controller o por debajo en la jerarquía (según la diapositiva, "objetos con menor o igual jerarquía").

![Inspector de un Animation Event: desplegable Function con las funciones públicas disponibles (PlayDustParticles, PlayStepAudio)](img/19/animation-event.jpg)

> [!NOTE] Ampliación
> En la práctica Unity solo ofrece las funciones públicas de los scripts que están **en el mismo GameObject que el Animator**. Por eso en el ejemplo de 2024-25 `PlayerAnimation` (que está junto al Animator, en el hijo) hace de puente: los eventos llaman a sus funciones y ella llama a `PlayerAttack`, que está en el padre.

### Animator: componente y ventana
El Animator es a la vez:
- **Componente**: añade propiedades de animación a un objeto de la escena. Necesita un **controller**, que se crea automáticamente al crear el primer clip o se crea en Assets como cualquier otro asset. Determina cuándo se actualiza la animación.
- **Ventana**: configura el Animator Controller.

El Animator Controller funciona como una **máquina de estados**: define la lógica de qué animación suena en cada momento. La ventana se divide en:
- **Layers**: capas de animaciones.
- **Parameters**: parámetros que se actualizan por programación.
- **Grid**: crea y edita los estados y las transiciones entre ellos.

![Ventana Animator: pestañas Layers y Parameters a la izquierda y el grid con Any State, Entry y los estados (el naranja es el estado por defecto)](img/19/ventana-animator.jpg)

### Parámetros
Tipos: **Float**, **Int**, **Bool** y **Trigger**. Se usan como **condiciones** de las transiciones. Se modifican desde código accediendo a la clase `Animator` con el nombre del parámetro y el valor:

| Función | Tipo de parámetro |
| --- | --- |
| `SetFloat("Nombre", valor)` | Float |
| `SetInteger("Nombre", valor)` | Int |
| `SetBool("Nombre", valor)` | Bool |
| `SetTrigger("Nombre")` | Trigger (solo el nombre: es una señal) |

La diapositiva muestra:

```csharp
animator.SetInteger("Jump", playerHealth);
animator.SetFloat("Speed", playerSpeed);
animator.SetBool("isGrounded", isGrounded);
animator.SetTrigger("Jump");
```

### Estados
- El grid contiene todos los estados de la layer. Siempre hay un **estado por defecto** (naranja), el primero en ejecutarse.
- Cada estado determina **qué clip** (Motion) se ejecuta, configura aspectos como la **velocidad** (Speed) y muestra sus transiciones.
- **Add Behaviour** añade un script que se ejecuta solo cuando se entra en ese estado.

![Inspector de un estado: Motion, Speed, Mirror, Cycle Offset, Write Defaults, lista de Transitions y botón Add Behaviour](img/19/estado-inspector.jpg)

### Transiciones
- Se crean con clic derecho sobre un estado (*Make Transition*) y arrastrando al estado destino.
- Al seleccionarla se ve su configuración:
  - **Has Exit Time**: si la transición depende de la duración de la animación (sale al terminar) o de una condición.
  - **Settings** y **timeline**: ajustan la transición (Exit Time, Transition Duration, Offset…).
  - **Conditions**: condiciones de salida con los parámetros.

![Inspector de una transición: Has Exit Time, Settings, timeline de mezcla entre los dos clips y Conditions (isGrounded = true, Speed Greater 0)](img/19/transicion-inspector.jpg)

## Ejemplo práctico: Player 2D con animaciones, ataque y disparo (2024-25)

### Objetos de la escena
`Assets/Scenes/SampleScene.unity`:
- **Player** (prefab, tag Player): Rigidbody2D, CapsuleCollider2D, PlayerStats (`playerHealth = 100`, `respawnTimes = 3`), PlayerMovement (`movementSpeed = 6`, `acceleration = 50`, `deceleration = 40`, `dashForce = 50`, `dashTime = 0.1`, `dashCoolDownTime = 1`, `gravityForce = -10`, `jumpForce = 5`, `maxJumps = 2`); en la escena se le añaden PlayerAttack y PlayerEffects.
  - **Player_Obj - Animado**: Animator (PlayerAnimatorController) + PlayerAnimation; dentro, los sprites del personaje.
  - **GroundCheck**, **Trail** (TrailRenderer), **DamageHitBox** y **HealthHitBox** (BoxCollider2D en las capas `DamageHitLayer` / `HelathHitLayer`).
- **DamageHitBox_sword** (capa DamageHitLayer): BoxCollider2D (Is Trigger) + PlayerDamage (`damage = 1000`, `bounceForce = 0`): la hitbox de la espada.
- **FirePoint**: punto desde el que sale la bala.
- **Enemy**: EnemyStats (`enemyHealth = 100`); hijos **DamageHitBox** (Is Trigger, EnemyDamage `damage = 1000`), **HealthHitBox** (tag Enemy) y los sprites.
- **PlayerAudio**: AudioSource que usa PlayerEffects.
- **TestingGrid** (capa Ground): SpriteShape con PolygonCollider2D.
- **Bullet** (prefab, capa DamageHitLayer): BulletBase + BoxCollider2D (Is Trigger) + sprite.

### Construcción del Player (animación)
1. El Player (padre) lleva la lógica y la física: Rigidbody2D, collider, `PlayerMovement`, `PlayerAttack`, `PlayerStats`.
2. El hijo **Player_Obj - Animado** lleva el **Animator** y `PlayerAnimation`; debajo cuelgan los sprites. Así las animaciones (que mueven y escalan los sprites) no tocan el Transform del objeto con física, y `PlayerMovement` voltea solo este hijo (`playerSpriteTranform.localScale`).
3. Se crean los clips en Animation (IdleAnim, RunAnim, JumpAnim, FallAnim, AttackAnim) y se añaden los Animation Events (tabla más abajo).
4. En el Animator Controller se crean los parámetros `HorizontalSpeed` (Float), `Jump` (Trigger), `IsGrounded` (Bool), `Attack` (Trigger) y las transiciones.

### Animator Controller: `PlayerAnimatorController`

```mermaid
stateDiagram-v2
    [*] --> IdleState
    IdleState --> RunState: HorizontalSpeed > 0.1
    RunState --> IdleState: HorizontalSpeed < 0.1
    IdleState --> JumpState: Jump
    RunState --> JumpState: Jump
    FallState --> JumpState: Jump (doble salto)
    JumpState --> FallState: Has Exit Time
    IdleState --> FallState: IsGrounded = false
    RunState --> FallState: IsGrounded = false
    FallState --> IdleState: IsGrounded = true y HorizontalSpeed < 0.1
    FallState --> RunState: IsGrounded = true y HorizontalSpeed > 0.1
    IdleState --> AttackAnim: Attack
    RunState --> AttackAnim: Attack
    AttackAnim --> IdleState: Has Exit Time
```

Todas las transiciones con condición tienen **Has Exit Time** desactivado (cambian en cuanto se cumple la condición); las de JumpState → FallState y AttackAnim → IdleState solo tienen Exit Time: esperan a que termine el clip.

**Animation Events** de los clips:

| Clip | Tiempo (s) | Función | Script |
| --- | --- | --- | --- |
| RunAnim | 0.17 y 0.42 | `PlayStepAudio` | PlayerEffects |
| JumpAnim | 0 | `PlayJumpAudio` | PlayerEffects |
| AttackAnim | 0.067 | `PlayAttackAudio` | PlayerEffects |
| AttackAnim | 0.083 | `InstantiateBullet` | PlayerAnimation |
| AttackAnim | 0.25 | `StopAttack` | PlayerAnimation |

> [!NOTE]
> `PlayerEffects` no está en el mismo objeto que el Animator según el resumen del proyecto (se añade al Player en la escena), así que no se ha podido confirmar desde las fuentes cómo reciben los eventos `PlayStepAudio`, `PlayJumpAudio` y `PlayAttackAudio`.

### Scripts

#### `PlayerAnimation.cs`
Único script que habla con el Animator. Los demás scripts no tocan parámetros: llaman a sus funciones públicas. También recibe los Animation Events y los reenvía a `PlayerAttack`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerAnimation : MonoBehaviour
{
    private PlayerAttack attack;
    //Recordatorio: Este script, se colocará con el animator en el hijo del "Player"
    //  porque se ha ordenado de esta manera "Player>Player_animación>Huesos y sprites

    //1 - Acceso al animator para conectar parámetros
    private Animator animator;

    //2 - Al estar en el mismo objeto, es más fácil hacer un "GetComponent" que arrastara el componente.
    // Get Component -> Busca y conecta donde le indiquemos el componente mencionado en el mismo objeto de este script
    private void Start()
    {
        animator = GetComponent<Animator>();
        attack = GetComponentInParent<PlayerAttack>();
    }

    //3 - Conectar variables con parámetros del animator
    //  - ¿Cuántos parámetros necesito conectar?

    //Funciones del animator para conectar parámetros
    //  -> Llamar a la función y entre paréntesis ("NombreDelParametro") o ("NombreDelParametro", valor)
    //SetInteger(); --> Para numeros enteros
    //SetFloat(); --> Para numeros con decimales
    //SetBool(); --> Para boleans
    //SetTrigger(); --> Para ejecutar una señal

    public void UpdateHorizontalSpeedValue(float horizontalSpeed)
    {
        animator.SetFloat("HorizontalSpeed", horizontalSpeed);
    }
    public void UpdateIsGroundedValue(bool isGrounded) 
    {
        animator.SetBool("IsGrounded", isGrounded);
    }
    public void JumpTrigger()
    {
        animator.SetTrigger("Jump");
    }

    //Attack
    public void StartAttack()
    {
        attack.AttackBehaviour(true);
        animator.SetTrigger("Attack");
    }
    public void StopAttack()
    {
        attack.AttackBehaviour(false);
    }
    public void InstantiateBullet()
    {
        attack.ShootBullet();
    }
}
```

**Cómo funciona:**
- `Start` cachea el `Animator` con `GetComponent` (mismo objeto) y `PlayerAttack` con `GetComponentInParent` (está en el padre Player).
- Una función por parámetro: `UpdateHorizontalSpeedValue` → Float `HorizontalSpeed`, `UpdateIsGroundedValue` → Bool `IsGrounded`, `JumpTrigger` → Trigger `Jump`. Los nombres en las cadenas deben coincidir exactamente con los del Animator.
- `StartAttack` marca el ataque como activo (bloquea el movimiento) y dispara el Trigger `Attack`.
- `StopAttack` e `InstantiateBullet` no se llaman desde código: las llama el clip **AttackAnim** con Animation Events (0.25 s y 0.083 s). Así el disparo sale en el frame exacto del golpe y el movimiento se libera cuando la animación lo indica.

#### `PlayerMovement.cs` (partes relacionadas con la animación)
El movimiento completo (aceleración, dash, salto doble, detección de suelo y paredes) se explica en el [tema 17](17-movimiento-jugador.md). Aquí solo interesan las llamadas a `PlayerAnimation` y el bloqueo durante el ataque.
Archivo: `U07_Animation&Attack/2024-25_U7_Animation&Attack_v3/Assets/Scripts/Player/PlayerMovement.cs`

```csharp
    private PlayerAnimation anim;
    public Rigidbody2D rb;

    public Transform playerSpriteTranform;

    //Movement Settings
    //Horizontal Settings
    public bool stopMovement;
    // ...
    public int faceDirection = 1; //Uso --> cambiar la dirección del sprite 
    // ...
    private void Start()
    {
        //Sección de "GetComponents" primero --> Se podría hacer en el Awake()
        anim = GetComponentInChildren<PlayerAnimation>(); //Recordar: Está en el hijo "GetComponent" no sirve

        SetDefaultAcceleration();
    }
    // ...
    private void UpdateMovement()
    {
        if (stopMovement)
        {
            rb.velocity = Vector3.zero;
            return;
        }
        // ...
    }
    //Movimiento Horizontal ---------------
    private void UpdateHorizontalVelocity()
    {
        // ...
        //Aplico velocidad en el vector
        hVelocity = Vector3.right * horizontalSpeed;

        //Aplicar animación
        anim.UpdateHorizontalSpeedValue(Mathf.Abs(horizontalSpeed));
    }
    private void UpdateDirection()
    {
        // ...
        //Aplicar faceDirection
        playerSpriteTranform.localScale = new Vector3(faceDirection, 1, 1);
    }
    // ...
    private void DashBehaviour()
    {
        //Se aplica la fuerza a la velocidad horizontal

        horizontalSpeed = dashForce * faceDirection;
        
        //TP
        //transform.position = startDashPosition + Vector3.right * dashForce * faceDirection;

        playerSpriteTranform.gameObject.SetActive(false); //Animacion

        dashTimeCount += Time.deltaTime;
        //1 - El dash se para por tiempo
        //2 - El dash se para al tocar una pared
        if (dashTimeCount > dashTime || isWallCollision)
        {
            playerSpriteTranform.gameObject.SetActive(true); //Animacion
            // ...
        }
    }
    // ...
    private void JumpBehaviour()
    {
        // ...
        if (jumpInput && (isGrounded || currentNumberOfJumps < maxJumps))
        {
            currentNumberOfJumps++;
            verticalSpeed = jumpForce;

            //Aplicar Animación
            anim.JumpTrigger();
        }
    }
    // ...
    private void GroundCheck()
    {
        isGrounded = Physics2D.OverlapCircle(groundCheck.position, groundCheckRadius, groundLayer);

        //Aplicar animación
        anim.UpdateIsGroundedValue(isGrounded);
    }
```

**Cómo funciona:**
- `anim` se busca con `GetComponentInChildren` porque `PlayerAnimation` está en el hijo animado.
- Cada frame (`Update` → `GroundCheck` y `UpdateMovement`) se envía `IsGrounded` y el **valor absoluto** de `horizontalSpeed` (la transición Idle/Run solo compara con 0.1, el signo da igual: la dirección la da la escala).
- `JumpTrigger()` se llama solo en el frame en que se salta, por eso el parámetro es un Trigger.
- `stopMovement` lo pone `PlayerAttack`: mientras es `true`, `UpdateMovement` anula la velocidad y sale, de modo que el personaje se queda quieto durante el ataque.
- El volteo y la "animación" del dash se hacen sobre `playerSpriteTranform` (el hijo): `localScale.x = faceDirection` y, durante el dash, se desactiva el sprite (solo se ve el Trail). En la primera versión de 2024-25 no existe esta ocultación del sprite y `faceDirection` es `private`; en `_v2`/`_v3` pasa a `public` porque `PlayerAttack` lo usa para orientar la bala.

#### `PlayerAttack.cs`
Lee la tecla de ataque, arranca la animación a través de `PlayerAnimation` y contiene la lógica que los eventos ejecutan: bloquear/desbloquear el movimiento y crear la bala.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerAttack : MonoBehaviour
{
    public PlayerMovement movement;
    public PlayerAnimation anim;

    private bool isAttacking;
    private bool attackInput;

    public GameObject bulletPrefab;
    public Transform firePoint;
    public float bulletSpeed;
    public float bulletDamage;
    public float bulletLifeTime;

    private void Update()
    {
        GetInputs();
    }

    private void GetInputs()
    {
        attackInput = Input.GetKeyDown(KeyCode.L);
        //attackInput = Input.GetMouseButtonDown(1);
        //attackInput = Input.GetButtonDown("Fire1");

        if (attackInput && !isAttacking && movement.isGrounded) 
        {
            anim.StartAttack();
        }
    }

    public void AttackBehaviour(bool attackingState)
    {
        isAttacking = attackingState;

        movement.stopMovement = isAttacking;
    }

    public void ShootBullet()
    {
        //Instanciar - Crear bala en la escena
        GameObject bulletInstance = Instantiate(bulletPrefab, firePoint.position, Quaternion.identity);

        //GetComponent de la instancia para acceder al script BulletBase
        BulletBase bullet = bulletInstance.GetComponent<BulletBase>();

        //Asignar valores a la bala --> se moverá
        bullet.SetBulletBehaviour(bulletSpeed, firePoint.right * movement.faceDirection, bulletDamage, bulletLifeTime);
    }

}
```

**Cómo funciona:**
- Ataque con `L` (comentadas las alternativas `GetMouseButtonDown(1)` y `GetButtonDown("Fire1")`). Solo se puede atacar si no se está atacando ya y se está en el suelo (`movement.isGrounded`).
- `AttackBehaviour(bool)` guarda el estado y lo copia en `movement.stopMovement`. Se llama con `true` desde `StartAttack` y con `false` desde el evento `StopAttack` del clip.
- `ShootBullet` (llamada por el evento `InstantiateBullet`): instancia el prefab en `firePoint`, obtiene su `BulletBase` y le pasa velocidad, dirección (`firePoint.right * movement.faceDirection`, es decir, hacia donde mira el personaje), daño y tiempo de vida.
- En la primera versión de 2024-25 (`2024-25_U7_Animation&Attack`) el script es igual pero sin los campos de bala ni `ShootBullet`: solo ataque cuerpo a cuerpo.

#### `BulletBase.cs`
Bala que se mueve por programación y daña al enemigo al tocarlo (añadido en `_v2`/`_v3`).

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class BulletBase : MonoBehaviour
{
    protected float bulletSpeed;
    protected Vector3 bulletDirection;
    protected float bulletDamage;
    protected float bulletLifeTime;

    private void Update()
    {
        BulletMovement();
    }

    private void BulletMovement()
    {
        transform.position += bulletDirection * bulletSpeed * Time.deltaTime;
    }

    public void SetBulletBehaviour(float speed, Vector3 direction, float damage, float lifeTime)
    {
        bulletSpeed = speed;
        bulletDirection = direction;
        bulletDamage = damage;
        bulletLifeTime = lifeTime;

        Destroy(gameObject, bulletLifeTime);
    }

    private void ResetBulletValues()
    {
        bulletSpeed = 0;
        bulletDirection = Vector3.zero;
        bulletDamage = 0;
        bulletLifeTime = 0;
    }

    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.tag == "Enemy")
        {
            //Debemos buscar "PlayerStats" hacia arriba con GetComponentInParent
            EnemyStats enemy = collision.GetComponentInParent<EnemyStats>();
            enemy.UpdateHealth(-bulletDamage);
        }
    }
}
```

**Cómo funciona:**
- Mientras la velocidad y la dirección valen 0 no se mueve; `SetBulletBehaviour` las rellena justo después del `Instantiate` y programa su destrucción con `Destroy(gameObject, bulletLifeTime)`.
- `Update` suma `bulletDirection * bulletSpeed * Time.deltaTime` a la posición: movimiento por programación, sin Rigidbody (el prefab solo tiene un BoxCollider2D Is Trigger).
- Al entrar en un trigger con tag `Enemy` (la HealthHitBox del enemigo), busca `EnemyStats` en el padre y le resta `bulletDamage`. El comentario dice "PlayerStats" pero busca `EnemyStats`.
- Los campos son `protected`, pensados para que otras balas hereden de esta clase; `ResetBulletValues` no se usa en el proyecto. La bala no se destruye al impactar: sigue hasta agotar su tiempo de vida.

#### `PlayerEffects.cs`
Funciones públicas de sonido pensadas para llamarse desde Animation Events.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerEffects : MonoBehaviour
{
    public AudioSource audioSource;

    [Header("Audio Clips")]
    public AudioClip jumpSFX;
    public AudioClip stepSFX;
    public AudioClip attackSFX;

    public void PlayJumpAudio()
    {
        audioSource.PlayOneShot(jumpSFX);
    }
    public void PlayStepAudio()
    {
        audioSource.PlayOneShot(stepSFX);
    }
    public void PlayAttackAudio()
    {
        audioSource.PlayOneShot(attackSFX);
    }
}
```

**Cómo funciona:** cada función reproduce un clip con `PlayOneShot` en el AudioSource `PlayerAudio` (no corta el sonido anterior, así que los pasos pueden solaparse). El clip RunAnim las llama dos veces por ciclo (un paso por pie), JumpAnim al inicio y AttackAnim en el golpe.

#### Daño con hitboxes: `PlayerDamage.cs`, `EnemyDamage.cs`, `EnemyStats.cs`, `PlayerStats.cs`
Cada personaje tiene una **DamageHitBox** (trigger que hace daño) y una **HealthHitBox** (zona que recibe daño). Los scripts de daño buscan las estadísticas en el padre porque las hitboxes son hijos.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerDamage : MonoBehaviour
{
    private PlayerMovement movement;

    public float damage;
    public float bounceForce = 6;

    private void Start()
    {
       movement = GetComponentInParent<PlayerMovement>();
    }

    //Este script se aplica a la "DamageHitBox" del enemigo
    //  L Busca la HealthHitBox del player
    //  L Aplica daño a su PlayerStats
    //  --> Problema: La HealthHitBox está en el hijo y el PlayerStats en el player
    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.tag == "Enemy")
        {
            //Debemos buscar "PlayerStats" hacia arriba con GetComponentInParent
            EnemyStats enemy = collision.GetComponentInParent<EnemyStats>();
            enemy.UpdateHealth(-damage);

            if (!movement.isGrounded)
            {
                ApplyJump();
            }
        }
    }

    private void ApplyJump() 
    {
        movement.ApplyBounceForce(bounceForce);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class EnemyDamage : MonoBehaviour
{
    public float damage;


    //Este script se aplica a la "DamageHitBox" del enemigo
    //  L Busca la HealthHitBox del player
    //  L Aplica daño a su PlayerStats
    //  --> Problema: La HealthHitBox está en el hijo y el PlayerStats en el player
    private void OnTriggerEnter2D(Collider2D collision)
    {
        if(collision.tag == "Player")
        {
            //Debemos buscar "PlayerStats" hacia arriba con GetComponentInParent
            PlayerStats player = collision.GetComponentInParent<PlayerStats>();
            player.UpdateHealth(-damage);
        }
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class EnemyStats : MonoBehaviour
{
    [Header("Enemy General Stats")]
    public float enemyHealth;
    private float actualEnemyHealth;

    private void Start()
    {
        actualEnemyHealth = enemyHealth;
    }

    public void UpdateHealth(float value)
    {
        actualEnemyHealth += value;

        if (actualEnemyHealth <= 0)
        {
            Destroy(gameObject);
        }
    }
}
```

`PlayerStats.cs` (fragmento; el resto guarda monedas, llaves y checkpoint):

```csharp
    private void Start()
    {
        ResetHealth();

        //Guardar posición inicial
        startPosition = transform.position;
        //Aplicar primer checkpoing con "vibrationPosition"
        currentCheckpoint = startPosition;
    }

    public void UpdateHealth(float value)
    {
        actualPlayerHealth += value;

        if (actualPlayerHealth <= 0)
        {
            if (respawnCount >= respawnTimes)
            {
                //Game Over
                Debug.Log("El Player murió");
            }

            //Respawn
            Respawn();
        }
    }
    // ...
    private void Respawn()
    {
        respawnCount++;
        transform.position = currentCheckpoint;
        ResetHealth();
    }
```

**Cómo funciona:**
- `PlayerDamage` está en la hitbox de la espada (`DamageHitBox_sword`, Is Trigger). Al tocar un collider con tag `Enemy` resta `damage` al `EnemyStats` del padre. Si el jugador está en el aire, llama a `ApplyBounceForce` para que rebote (pisar al enemigo); en la escena `bounceForce = 0`. El comentario del script está copiado de `EnemyDamage` y no describe este caso.
- `EnemyDamage` hace lo mismo al revés: al tocar algo con tag `Player`, resta vida al `PlayerStats` del padre.
- Valores sumados con signo: el daño se pasa negativo (`-damage`) a `UpdateHealth`, que suma. `EnemyStats` destruye al enemigo al llegar a 0; `PlayerStats` lo devuelve al último checkpoint y restaura la vida. Al superar `respawnTimes` solo escribe "El Player murió" y sigue reapareciendo: el Game Over no está implementado.

### Cómo funciona (flujo del ataque)

```mermaid
sequenceDiagram
    participant In as Input (L)
    participant PA as PlayerAttack
    participant An as PlayerAnimation
    participant Anim as Animator (AttackAnim)
    participant PM as PlayerMovement
    participant B as BulletBase
    In->>PA: Update → GetInputs()
    PA->>An: StartAttack() (si !isAttacking y isGrounded)
    An->>PA: AttackBehaviour(true)
    PA->>PM: stopMovement = true
    An->>Anim: SetTrigger("Attack")
    Anim-->>PA: evento 0.067 s PlayAttackAudio (PlayerEffects)
    Anim->>An: evento 0.083 s InstantiateBullet()
    An->>PA: ShootBullet()
    PA->>B: Instantiate + SetBulletBehaviour(...)
    Anim->>An: evento 0.25 s StopAttack()
    An->>PA: AttackBehaviour(false)
    PA->>PM: stopMovement = false
    Anim->>Anim: Exit Time → IdleState
```

En paralelo, cada `Update` de `PlayerMovement` lee inputs, comprueba suelo y paredes (enviando `IsGrounded`), calcula la velocidad (enviando `HorizontalSpeed`) y lanza `Jump` al saltar. El Animator decide el estado con esos parámetros.

### Variante 2024-25: gancho (`_hook`)
En `2024-25_U7_Animation&Attack_hook` la tecla `K` deja de hacer el dash horizontal y lanza un **gancho**: busca un objeto de la capa `hookLayer` cerca y se impulsa hacia él, dibujando la cuerda con un **LineRenderer**. `PlayerAnimation` y `PlayerAttack` son los de la primera versión (sin bala). Líneas que cambian en `PlayerMovement.cs`:

```csharp
    [Header("Hook Settings")]
    public LayerMask hookLayer;
    public LineRenderer lineRenderer;
    public Transform hookStartPosition;
    public float hookCheckRadius = 10f; 
    // ...
    private Vector3 hookDirection;
    // ...
        lineRenderer.enabled = false;
    // ...
    private void HookCheck()
    {

        Collider2D hookCollider = Physics2D.OverlapCircle(transform.position, hookCheckRadius, hookLayer);

        if (hookCollider != null)
        {
            lineRenderer.enabled = true;
            lineRenderer.SetPosition(0, hookStartPosition.position);
            lineRenderer.SetPosition(1, hookCollider.transform.position);

            hookDirection = hookCollider.transform.position - transform.position;
            hookDirection.Normalize();  

            isDashing = true;
        }
    }
```

- `UpdateInputs` llama a `HookCheck()` al pulsar `K` (en lugar de activar el dash directamente). Si hay un punto de enganche en el radio, activa la línea entre `hookStartPosition` y el objetivo, calcula la dirección normalizada y activa `isDashing`.
- `UpdateMovement`, si `isDashing`, ejecuta `DashBehaviour()` y sale; ahí se aplica `rb.velocity = dashForce * hookDirection;` (dirección libre, no solo horizontal) y al acabar el tiempo se desactiva el `lineRenderer`.
- `UpdateDirection` conserva el tamaño del sprite al voltear: `float value = Mathf.Abs(playerSpriteTranform.localScale.x);` y multiplica la nueva escala por `value`.
- `PlayerStats` tiene una línea comentada `//anim.SetDamageTrigger();` en `UpdateHealth`: una animación de daño prevista pero no implementada.

## Otras versiones del ejemplo

### 2022-23: ataque con evento que alterna el estado
Proyecto `U09_Animación/2022-23_U9_Animation`, escena `Movement.unity`:
- **Character** (capa Player): Animator (CharacterAnimator), Rigidbody2D (`gravityScale = 3`), CapsuleCollider2D, PlayerMovement (`playerAcceleration = 50`, `playerDeceleration = 100`, `xMaxSpeed = 10`, `jumpForce = 13`, `yMaxSpeed = 20`), PlayerAttack. Hijos: GroundCheck y un esqueleto de sprites (Torso, Head, Thigh/Leg/Foot, Shoulder/Arm/Hand) con una **sword** (BoxCollider2D Is Trigger) en la mano.
- **Enemy** (tag Enemy): BoxCollider2D, Rigidbody2D.

Aquí el Animator está en el mismo objeto que los scripts y `PlayerMovement` envía los parámetros directamente en una función propia, llamada al final de `Update`:

```csharp
    private void SetAnimations()
    {
        animator.SetFloat("horizontalSpeed", Mathf.Abs(xSpeed));
        animator.SetFloat("verticalSpeed", ySpeed);
        animator.SetBool("isGrounded", isGrounded);
    }
```

y el trigger de salto dentro de `VerticalMovement` (`animator.SetTrigger("jumpTrigger");`). Parámetros del controller: `horizontalSpeed`, `verticalSpeed` (Float), `isGrounded` (Bool), `jumpTrigger`, `attack` (Trigger); estados Idle, Running, Jumping Launch, Jumping Fall, Attack. Además de `horizontalSpeed` (> 0.1 / < 0.1) usa `verticalSpeed < 0.1` junto con `isGrounded = false` para pasar a la caída.

> [!TIP] Alternativa (año 2022-23)
> Mismo patrón (Trigger + evento + bloqueo del movimiento) pero con **un solo método que alterna** el estado. El clip `Attack` llama a `AttackBehaviour` dos veces, al principio (0.033 s) y al final (0.483 s): la primera lo pone a `true` y la segunda a `false`. El daño lo hace el propio trigger de la espada.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerAttack : MonoBehaviour
{
    public Animator animator;
    public PlayerMovement playerMovement;

    public float attackDamage;
    private bool attackButton;
    private bool isAttacking;

    private void Update()
    {
        GetInput();
    }

    private void GetInput()
    {
        attackButton = Input.GetKeyDown(KeyCode.K);
        
        if(attackButton && !isAttacking)
        {
            animator.SetTrigger("attack");
        }
    }
    public void AttackBehaviour()
    {
        isAttacking = !isAttacking;

        playerMovement.stopPlayerMovement = isAttacking;
    }

    private void OnTriggerEnter2D(Collider2D collision)
    {
        if(collision.tag == "Enemy")
        {
            Debug.Log("Do damage: " + attackDamage);

            Rigidbody2D enemyRB = collision.GetComponent<Rigidbody2D>();
            enemyRB.AddForce(transform.right * 2 * playerMovement.playerDirection, ForceMode2D.Impulse);
        }
    }
}
```

- `OnTriggerEnter2D` recibe las colisiones del trigger de la espada (es hijo del objeto con Rigidbody2D, así que el mensaje llega al padre). Al tocar al `Enemy` no resta vida (solo `Debug.Log`), sino que lo **empuja** con `AddForce(..., ForceMode2D.Impulse)` en la dirección en que mira el jugador.
- La versión de 2024-25 es más robusta: `AttackBehaviour(bool)` con valor explícito no puede quedar desincronizado si un evento no llega a ejecutarse, y la animación pasa por `PlayerAnimation`.

### 2022-23: cañón 3D con partículas y sonido por evento
Escena `SampleScene.unity`: **Canon** con Animator, CanonShoot (`canonForce = 10`, `firePoint` → Firepoint) y CanonEffects (Particle System de humo en Firepoint, AudioSource `CanonAudio`, clip `arcade-game-explosion-2759.wav`); prefab **Bullet** con Rigidbody y SphereCollider. El clip `CanonShoot.anim` tiene dos eventos en 0.83 s: `PlayShoot` y `ShootBullet`. Es decir, **la animación dispara** y el código solo ofrece las funciones públicas.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CanonShoot : MonoBehaviour
{
    [Header("Bullet Settings")]
    public GameObject bulletPrefab;

    [Header("Canon Settings")]
    public Transform firePoint;
    public float canonForce;

    public void ShootBullet()
    {
        GameObject bulletInstance = Instantiate(bulletPrefab, firePoint.position, Quaternion.identity);
        Bullet bullet = bulletInstance.GetComponent<Bullet>();

        bullet.ShootBullet(firePoint.right, canonForce);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Bullet : MonoBehaviour
{
    private Rigidbody rb;

    public void ShootBullet(Vector3 direction, float force)
    {
        rb = GetComponent<Rigidbody>();

        rb.AddForce(direction * force, ForceMode.VelocityChange);
        Destroy(gameObject, 2);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CanonEffects : MonoBehaviour
{
    [Header("Particle System")]
    public ParticleSystem smokeParticle;

    [Header("Audio Source")]
    public AudioSource audioSource;

    [Header("Audio Clips")]
    public AudioClip shootAudio;

    public void PlayShoot()
    {
        smokeParticle.Play();
        audioSource.PlayOneShot(shootAudio);
    }
}
```

- `ShootBullet` crea la bala en `firePoint` y le pasa `firePoint.right` como dirección; la bala aplica una fuerza `ForceMode.VelocityChange` (cambio de velocidad instantáneo, sin tener en cuenta la masa) y se destruye a los 2 s.
- `PlayShoot` lanza el humo (`ParticleSystem.Play()`) y el sonido (`PlayOneShot`): animación + VFX + audio sincronizados por el mismo frame del clip.
- El proyecto incluye también `Camera/CameraFollow.cs` (seguimiento con `Vector3.Slerp` en `FixedUpdate` y límites con `Mathf.Clamp` entre `pointA` y `pointB`), pero no está asignado en ninguna escena.

### 2021-22: cañón 2D con carga de potencia y animación de interfaz
Proyecto `U09_Animación/2021-22_U9_Animator` (sin presentación). Escena `Canon.unity`: **Canon** con Animator (Canon.controller) y CanonShoot (`bulletForce = 50`, `firePoint`, `center`), hijos Center, Canon/CanonBase, Wheel (sprites) y Firepoint; prefab **Bullet** con Rigidbody2D y CircleCollider2D. Aquí es el **código** el que controla la animación mediante un Bool y un Float:

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CanonShoot : MonoBehaviour
{
    private Animator animator;

    public Transform firePoint;
    public Transform center;
    public GameObject bulletPrefab;
    public float bulletForce;

    private bool shootButton;
    private bool canShoot;
    private float intensity;

    private void Awake()
    {
        animator = GetComponent<Animator>();
    }

    private void Update()
    {
        GetInput();
        CanonBehaviour();
        SetAnimation();
    }
    private void GetInput()
    {
        shootButton = Input.GetKey(KeyCode.K);
    }
    private void SetAnimation()
    {
        animator.SetBool("ShootButton", shootButton);
        animator.SetFloat("Intensity", intensity);
    }

    private void CanonBehaviour()
    {
        if (shootButton)
        {
            intensity += Time.deltaTime;
            canShoot = true;
        }
        else if (canShoot && !shootButton) 
        {
            canShoot = false;
            Shoot();
        }
        else intensity = 0;
    }
    private void Shoot()
    {
        Vector3 shootDirection = firePoint.position - center.position;

        GameObject bulletInstance = Instantiate(bulletPrefab, firePoint.position, Quaternion.identity);

        Bullet bullet = bulletInstance.GetComponent<Bullet>();
        bullet.SetBullet(bulletForce * intensity, shootDirection);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Bullet : MonoBehaviour
{
    private float bulletForce;
    private Vector3 bulletDirection;

    public Rigidbody2D rb;

    private void Awake()
    {
        rb = GetComponent<Rigidbody2D>();
    }
    private void Start()
    {
        Destroy(gameObject, 3);
    }
    private void BulletMovement()
    {
        rb.AddForce(bulletDirection * bulletForce, ForceMode2D.Force);
    }
    public void SetBullet(float force, Vector2 direction)
    {
        bulletForce = force;
        bulletDirection = direction;

        BulletMovement();
    }
}
```

- Mientras se mantiene `K` (`GetKey`), `intensity` crece con `Time.deltaTime`; al soltar se dispara una vez (`canShoot` evita disparar en cada frame) y en el frame siguiente `intensity` vuelve a 0.
- `SetAnimation` envía cada frame `ShootButton` (Bool) e `Intensity` (Float). En el controller, `ShootButton = true` lleva de `Canon_Idle` a la carga (`Canon_LowPower`), `Intensity > 2` a `Canon_MidPower` e `Intensity > 6` a `Canon_HighPower` (dentro de la sub-máquina `Canon_Shoot`); `ShootButton = false` vuelve al reposo. La animación muestra visualmente cuánta potencia se ha acumulado.
- La dirección del disparo es el vector `center → firePoint`, que gira con el cañón; la fuerza es `bulletForce * intensity`.

Escena `InterfaceAnimation.unity`: un **Canvas** (`UI`) con Animator (UI.controller) que pasa entre las pantallas StartScreen y CreditsScreen con los clips StartMenu, StartToCreditsTransition, CreditsMenu y CreditsToStartTransition (los de transición no hacen bucle), más un TransitionPanel negro. Los botones (Start, Credits, Return) usan **Transition = Animation** con `Button.controller` (triggers Normal, Highlighted, Pressed, Selected, Disabled). Muestra que el Animator también sirve para animar UI sin código propio. No se ha podido ver desde las fuentes qué dispara los cambios de pantalla (los `OnClick` de los botones están en la escena).

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Animation (ventana) | Editor de clips: timeline con keyframes de cualquier propiedad, modo grabación y eventos. |
| Clip | Asset `.anim` con una animación; se crea desde la ventana Animation. |
| Animator (componente) | Añade animación a un objeto; necesita un Animator Controller. |
| Animator Controller | Máquina de estados que decide qué clip se reproduce. |
| Estado | Nodo del Animator que reproduce un clip (Motion) con su velocidad; el naranja es el estado por defecto. |
| Transición | Paso entre estados; se controla con Has Exit Time y Conditions. |
| Parámetro | Float, Int, Bool o Trigger que se cambia por código (`SetFloat`, `SetInteger`, `SetBool`, `SetTrigger`) y sirve de condición. |
| Animation Event | Marca en el timeline que llama a una función pública en ese frame. |
| Add Behaviour | Script (StateMachineBehaviour) que se ejecuta al entrar en un estado. |
| Hitbox | Collider trigger que hace daño (DamageHitBox) o lo recibe (HealthHitBox). |

## Errores comunes
- Los nombres de los parámetros son cadenas: `"HorizontalSpeed"` en código debe coincidir exactamente con el del Animator (2024-25 usa mayúscula inicial, 2022-23 minúscula).
- `GetComponent` solo busca en el mismo objeto: si el Animator o un script están en el hijo o en el padre hay que usar `GetComponentInChildren` / `GetComponentInParent` (comentarios de `PlayerMovement`, `PlayerAnimation`, `EnemyDamage`).

> [!NOTE] Ampliación
> - Un Animation Event solo aparece en el desplegable si la función es **pública** y está en un script del mismo GameObject que el Animator.
> - Los scripts usan `collision.tag == "Enemy"`; `collision.CompareTag("Enemy")` hace lo mismo y es más eficiente.
> - Si una transición que depende de una condición tiene **Has Exit Time** activado, esperará a que termine el clip y el personaje responderá con retraso.
