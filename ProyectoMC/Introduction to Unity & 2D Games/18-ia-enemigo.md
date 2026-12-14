# 18 · IA de enemigo

> **Fuentes:** presentación `U08_Mecánicas/2022-23_U8_IA. Enemigo.pptx` · proyectos `U06_Mecánicas/2024-25_U6_Enemy`, `U06_Mecánicas/2024-25_U6_Enemy_v2`, `U06_Mecánicas/2024-25_U6_Enemy_v3` · Unity 2022.3.47f1
> **Versiones:** teoría de 2022-23 (única presentación) · código base 2024-25 `Enemy_v3` (máquina de estados completa con niveles de inteligencia, transiciones agrupadas en funciones `Set...State`, patrulla por objetivo) · añadido de `Enemy_v2`: `BasicEnemyStateController` (primera IA solo con Idle/Patrol) · `Enemy` (v1): patrulla de ida y vuelta con `setDirection`, como alternativa · `AdvancedEnemyAttack`, `AdvancedEnemyData`, `AdvancedEnemyAnimations` y `DamageTrigger`: idénticos en los tres proyectos
> **Anterior:** [17 · Mecánicas: movimiento del jugador](17-movimiento-jugador.md) · **Siguiente:** [19 · Animación (y ataque)](19-animacion.md)

## Objetivos
- Conocer los usos de la inteligencia artificial en videojuegos: NPCs, toma de decisiones, generación procedural, navegación y adaptación de la dificultad.
- Diseñar una IA de enemigo como máquina de estados: definir estados (Idle, Patrol, Chase, Attack) y las transiciones con sus condiciones.
- Implementar la máquina de estados en C# con un `enum`, un `switch` y una función por estado.
- Usar `Physics2D.Raycast` y `Physics2D.OverlapCircleAll` como "sensores" para detectar paredes, caídas, obstáculos saltables y al jugador.
- Separar el "cerebro" del enemigo (StateController) de su movimiento, ataque, vida y animaciones.

## Teoría

### Inteligencia artificial
Una inteligencia artificial es un sistema desarrollado para realizar tareas que normalmente requieren inteligencia humana: aprendizaje, razonamiento, resolución de problemas y toma de decisiones. Utiliza datos recopilados mediante algoritmos y modelos estadísticos para identificar patrones, hacer predicciones o tomar decisiones.

### IA en videojuegos
Hoy es crucial que un videojuego use IA de varias formas para mejorar la experiencia del jugador. Tipos:

| Tipo | Qué hace |
| --- | --- |
| **NPCs** | Se define el comportamiento del personaje para que identifique el entorno y a otros personajes e interactúe con ellos. Se usan raycasts, colliders y triggers, y se suele combinar con una máquina de estados o con *pathfinding*. Con *Behaviour Tree* y *Machine Learning* se crean comportamientos muy complejos o más difíciles. |
| **Toma de decisiones** | El personaje tiene capacidad para elegir: crea una estrategia y la aplica. Lo hace más desafiante y menos repetitivo. |
| **Generación procedural** | Genera terreno, niveles y texturas de forma infinita y única. Ejemplo: generar un *height map* y, según la escala de grises, asignar texturas o instanciar elementos. |
| **Pathfinding y navegación** | Calcula el mejor camino y evita obstáculos; da a los NPCs un recorrido más lógico. Se genera una *mesh* con información y el *agent* decide el mejor camino. |
| **Adaptación de la dificultad** | Ajusta la dificultad según el rendimiento del jugador para que el juego siga siendo atractivo y desafiante. |

### "Mi primera IA": planteamiento
Hay muchas maneras de crear una IA, desde muy complejas a muy sencillas. La del curso tiene una estructura sencilla y usa **"sensores"** para identificar el terreno y responder a los obstáculos. Pasos:

1. **Definir estados**: qué comportamientos tiene.
2. **Definir transiciones** entre estados y sus condiciones.
3. **Implementar el código**: detección del entorno, cada estado y su funcionamiento, cada transición con la condición que interrumpe el estado.

### Estados
Definir los estados de un enemigo es definir sus comportamientos:

| Estado | Comportamiento |
| --- | --- |
| **Idle** | Permanece en calma, sin movimiento. |
| **Patrol** | Se mueve cada cierto tiempo dentro de un rango de patrulla. |
| **Chase** | Ha detectado al jugador y va tras él. |
| **Attack** | Está lo bastante cerca para atacar y realiza la acción. |

### Transiciones
Las transiciones cambian de forma lógica el estado actual. Las condiciones más habituales son:
- **Tiempo**: un temporizador.
- **Detección de Collision/Trigger**: triggers, colliders o raycast.
- **Distancia**: distancia de la IA respecto a un objetivo (*target*).

Hay que tener en cuenta todas las condiciones posibles: las transiciones son el "cerebro" del sistema, la parte más difícil y donde más errores se producen.

Diagrama de la presentación:

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Patrol: supera el tiempo de espera
    Patrol --> Idle: encuentra obstáculo o completa movimiento
    Idle --> Chase: detecta al player
    Patrol --> Chase: detecta al player
    Chase --> Attack: está cerca del player
    Attack --> Chase
    Chase --> Patrol: no detecta al player o encuentra un obstáculo
```

![Diagrama de transiciones de la presentación](img/18/transiciones-estados.png)

> En el proyecto de 2024-25 dos flechas cambian: al perder al jugador (o encontrar un obstáculo), Chase vuelve a **Idle** (no a Patrol), y al acabar el ataque, Attack vuelve también a **Idle** (ver [Cómo funciona](#cómo-funciona)).

### Implementación: enum, switch y funciones
La máquina de estados sencilla necesita:
- Un **`enum`** con todos los estados.
- El condicional **`switch`**.
- **Una función por estado.**
- **Condiciones** para cambiar de estado.
- **Interacción y detección** del entorno, más una respuesta.

**Enum.** Los valores de una enumeración son `int`, empiezan en 0 y llegan hasta el último elemento. Se declara así (presentación):

```csharp
public enum States
{
    idle,
    patrol,
    chase,
    attack
}
```

O en una línea, junto con la variable que guarda el estado actual, que se usa como cualquier otra variable:

```csharp
public enum States {idle, patrol, chase, attack}
public States currentState;
```

**Switch.** Igual que `if`/`else`, ejecuta código cuando se cumple una condición, pero plantea una lista de casos. Cada caso empieza con `case`, la condición y `:`, después el código y finalmente `break` para cerrar el caso. Existe un caso por defecto, `default`, que no necesita condición. Ejemplo de la presentación:

```csharp
int years = 8;

switch (years)
{
    case years <= 0:
        Debug.Log("No ha nacido");
        break;
    case years < 12:
        Debug.Log("Es pequeño");
        break;
    case years > 12 && years < 18:
        Debug.Log("Es adolescente");
        break;
    case years < 18:
        Debug.Log("Es adulto");
        break;
}
```

> [!NOTE] Ampliación
> Este ejemplo de la diapositiva no compila en C#: un `case` no puede repetir la variable (`case years <= 0:`). Con patrones relacionales (C# 9, disponible en Unity 2022.3) se escribe `case <= 0:`, `case < 12:`, `case > 12 and < 18:`, y el último caso debería ser `case >= 18:` (o `default:`). En el proyecto, el `switch` se usa de la forma habitual, con un valor del `enum` en cada `case`.

**Funciones por estado.** La máquina de estados separa mucho más los comportamientos: más control, organización y limpieza. Cada función ejecuta solo lo necesario para su comportamiento:

```csharp
private void Idle()
{

    //Idle Behaviour

}
private void Patrol()
{

    //Patrol Behaviour

}

private void Chase()
{

    //Chase Behaviour

}
private void Attack()
{

    //Attack Behaviour

}
```

**Cambio de estado.** Cuando se cumple la condición de una transición, se sustituye el valor de `currentState` por otro valor del `enum`:

```csharp
private void SetState(States state)
{
    currentState = state;
}
```

Ejemplo de transición por distancia de la presentación (al llegar al objetivo de patrulla, pasa a Idle):

```csharp
Vector3 enemyPosition = transform.position;
Vector3 target = enemy.target;

float distance = Vector2.Distance(enemyPosition, target);

//ChangeState
if((distance < 0.1f && fixedPatrol))
{
    SetState(States.idle);
}
```

En el proyecto esta función se llama `ChangeState` y la comprobación equivalente es `enemyMovement.GetDistance() < 0.1f` dentro de `EnemyPatrol()`.

### Interacción y detección: raycast
Unity ofrece varias formas de que un objeto detecte a otros, siempre a partir de **colliders, triggers y raycast** (o derivados). Es importante usar **tags** para diferenciar objetos y **layers** para diferenciar colliders. Además de `OnTrigger` y `OnCollision`, es muy común usar **raycasts**: forman parte de las físicas de Unity, detectan colisiones, parten de un punto de origen con una dirección y una longitud, y devuelven un `bool`.

![Parámetros de Physics2D.Raycast](img/18/raycast-2d.jpg)

`Physics2D.Raycast(Vector2 origen, Vector2 dirección, float distancia, int layerMask)`. Ejemplo de la presentación (detector de suelo delante del enemigo):

```csharp
Vector2 grounDetectorPos = centerPos.position + Vector3.right * enemyDirection;
bool detectGround = Physics2D.Raycast(grounDetectorPos, Vector2.down,
   groundDetectorDistance, groundLayer);
```

En el proyecto, este es `FallDetector()`; además hay un raycast de pared, dos para decidir si saltar, y un `OverlapCircleAll` para "sentir" al jugador.

## Ejemplo práctico: enemigo 2D con máquina de estados

> [!NOTE] La presentación es de 2022-23 y no tiene proyecto; el código es de 2024-25 (unidad 6), un plataformas 2D con el mismo diseño de estados. Hay tres proyectos sucesivos: `Enemy` (v1) y `Enemy_v2` tienen un único tipo de enemigo; `Enemy_v3` añade tres niveles de inteligencia y es la versión documentada.

### Objetos de la escena
Escena `Enemies.unity` (`Enemy_v3`):
- **Terrain** (layer Ground): varios `Terrain_00` con SpriteShape + PolygonCollider2D.
- **Player** (prefab, tag Player): PlayerData, PlayerMovement (`movementSpeed = 8`), PlayerAttack (`swordDamage = 20`), Rigidbody2D (`gravityScale = 4`), CapsuleCollider2D; hijos `GroundCheck` y `Player_Animator` (Animator, PlayerAnimations, Sword con BoxCollider2D trigger). Su `PlayerMovement` es el de `2024-25_U6_Mechanics` del tema [17](17-movimiento-jugador.md) (aceleración con `MoveTowards`, gravedad propia, salto mantenido) con dos campos más (`playerAnimations`, `stopPlayerMovement`); usa `rb.velocity`, no `linearVelocity` como la base del 17 (Unity 2022.3).
- **Main Camera** y **CameraZone** (PointA, PointB). En `BattleScene.unity` la cámara lleva `CameraFollow`.
- **AdvancedEnemy - LOW / MID / HIGH Intelligence** (prefabs, tag Enemy, layer Enemy): ver abajo.

### Construcción del enemigo
Los tres prefabs tienen la misma estructura y solo cambian `currentIntelligenceLevel` (0 Low, 1 Mid, 2 High), `patrolRange` (9.15 / 12.56 / 16.19) y `colorRange` (amarillo / naranja / rojo, para el Gizmo):
1. Raíz con **Rigidbody2D** (`gravityScale = 4`) y **CapsuleCollider2D**, tag `Enemy`, layer `Enemy`.
2. **AdvancedEnemyData** (`initialEnemyHealth = 100`).
3. **AdvancedEnemyStateController**: `minTime = 0.5`, `maxTime = 3`, `patrolSpeed = 5`, `chaseSpeed = 7`, `senseCenter → SenseObj`, `senseRadius = 6`, `searchTime = 2`, `attackDistance = 1.5`, `stopAtEdges = false`, `collisionLayers = Ground`, `wallStopDistance = 1.5`, `stepStopDistance = 0.5`, `fallingHeightLimit = 5`, `jumpHeightUnitsRequired = 2.25`, `jumpDistanceRequired = 2.5`.
4. **AdvancedEnemyMovement**: `rb` → la raíz, `enemyAnimations` y `enemySpriteTranform` → `Enemy_Animator`, `acceleration = 50`, `deceleration = 50`, `gravityForce = -20`, `jumpForce = 13`, `groundCheck → GroundCheck`, `groundLayer = Ground`, `groundCheckRadius = 0.44`.
5. **AdvancedEnemyAttack** (`swordDamage = 10`).
6. Hijos: `SenseObj` (centro del círculo de detección), `GroundCheck`, `Enemy_Animator` (Animator + **AdvancedEnemyAnimations**, con los sprites y la `Sword` con BoxCollider2D trigger) y `DamageTrigger` (BoxCollider2D trigger + **DamageTrigger** con `damage = 1000`).

Animator `EnemyAnimatorController`: estados Fall, Attack, Jump…; parámetros `xSpeed`, `ySpeed` (float), `isGrounded` (bool), `jump`, `attack` (trigger). La animación `Enemy_Attack` tiene un Animation Event `StopAttack` en `t = 0.87 s`.

### Scripts

#### `AdvancedEnemyStateController.cs`: el "cerebro"
Decide en qué estado está el enemigo y qué "inputs" envía a `AdvancedEnemyMovement` y `AdvancedEnemyAttack`. Ruta: `U06_Mecánicas/2024-25_U6_Enemy_v3/Assets/Scripts/Enemy/AdvancedEnemy/AdvancedEnemyStateController.cs` (366 líneas, se muestra por partes).

**Declaraciones: dos `enum` y los parámetros de cada estado.**

```csharp
public class AdvancedEnemyStateController : MonoBehaviour
{
    //Acceso a AdvancedEnemyMovement
    private AdvancedEnemyMovement enemyMovement;
    private AdvancedEnemyAttack enemyAttack;

    //Intelligence
    public enum IntelligenceLevel
    {
        Low,
        Mid,
        High
    }
    [Header("Intelligence Level")]
    public IntelligenceLevel currentIntelligenceLevel;

    //States
    public enum States
    {
        Idle,
        Patrol,
        Chase,
        Attack
    }
    [Header("States")]
    public States currentState;

    [Header("Idle Settings")]
    public float minTime = 0.5f;
    public float maxTime = 3f;
    private float idleTime = 0.5f;
    private float idleTimeCount = 3;

    [Header("Patrol Settings")]
    public float patrolSpeed = 4;
    public float patrolRange;
    public bool viewRange;
    public Color colorRange;

    [Header("Chase Settings")]
    public float chaseSpeed = 6;
    public Transform senseCenter;
    public float senseRadius = 6;
    private Transform playerTransform;
    public float searchTime = 3;
    private float searchTimeCount;

    [Header("Attack Settings")]
    public float attackDistance = 1.5f;

    [Header("Collision Settings")]
    public bool stopAtEdges;
    public float centerOffset = 0.5f;
    public LayerMask collisionLayers;

    [Header("Wall Collision Settings")]
    public float wallStopDistance = 1.2f; //Detecta la pared

    [Header("Fall Detection Settings")]
    public float stepStopDistance = 1.2f; //Paso adelantado para comprobar el suelo
    public float fallingHeightLimit = 3; //Cuánto puede dejarse caer (debe poder volver a saltar)

    [Header("Jump Collision Settings")]
    public float jumpHeightUnitsRequired = 2; //Altura de salto
    public float jumpDistanceRequired = 2; //Distancia de salto

    private void Awake()
    {
        //Accede automaticamente al componente "AdvancedEnemyMovement" y lo asigna a la variable.
        //Permite el acceso a todas las variables y funciones públicas de "AdvancedEnemyMovement" 
        enemyMovement = GetComponent<AdvancedEnemyMovement>();
        enemyAttack = GetComponent<AdvancedEnemyAttack>();
    }

    private void Start()
    {
        SetIdleState();
    }
```

- `States` es el `enum` de la teoría; `currentState` aparece en el Inspector como desplegable.
- `IntelligenceLevel` es un segundo `enum` que decide **qué estados están disponibles**.
- Las referencias a los otros componentes se cachean en `Awake`; `Start` entra en Idle.
- `patrolRange` (con `colorRange`) se dibuja como esfera en el Gizmo; `senseCenter`/`senseRadius` definen el círculo en el que "siente" al jugador.

**Update: un `switch` por nivel de inteligencia, y dentro, un `switch` por estado.**

```csharp
    void Update()
    {
        switch (currentIntelligenceLevel)
        {
            case IntelligenceLevel.Low:
                LowIntelligenceStateMachineBehaviour();
                break;
            case IntelligenceLevel.Mid:
                MidIntelligenceStateMachineBehaviour();
                break;
            case IntelligenceLevel.High:
                HighIntelligenceStateMachineBehaviour();
                break;
        }
    }

    private void LowIntelligenceStateMachineBehaviour()
    {
        switch (currentState)
        {
            case States.Idle:
                EnemyIdle();
                break;
            case States.Patrol:
                EnemyPatrol();
                break;
        }
    }
    private void MidIntelligenceStateMachineBehaviour()
    {
        switch (currentState)
        {
            case States.Idle:
                EnemyIdle();
                break;
            case States.Patrol:
                EnemyPatrol();
                break;
            case States.Chase:
                EnemyChase();
                break;
        }
    }

    private void HighIntelligenceStateMachineBehaviour()
    {
        switch (currentState)
        {
            case States.Idle:
                EnemyIdle();
            break;
            case States.Patrol:
                EnemyPatrol();
                break;
            case States.Chase:
                EnemyChase();
                break;
            case States.Attack:
                EnemyAttack();
                break;
        }
    }

    private void ChangeState(States newState)
    {
        currentState = newState;
    }
    private bool StopMovementTrigger()
    {
        if ((WallDetector() || !FallDetector()) && !JumpDetector()) return true;
        else return false;

    }

    private bool CanDetectPlayer()
    {
        if (currentIntelligenceLevel == IntelligenceLevel.Mid || currentIntelligenceLevel == IntelligenceLevel.High) return true;
        else return false;

    }
```

| Nivel | Estados que ejecuta | Comportamiento |
| --- | --- | --- |
| **Low** | Idle, Patrol | Patrulla y descansa; nunca persigue. |
| **Mid** | Idle, Patrol, Chase | Persigue al jugador, pero no ataca. |
| **High** | Idle, Patrol, Chase, Attack | IA completa del diagrama. |

- `ChangeState` es la función de cambio de estado de la teoría (`SetState` en la presentación).
- `StopMovementTrigger()` agrupa la condición de "obstáculo": hay pared **o** no hay suelo delante, **y** no se puede saltar.
- `CanDetectPlayer()` impide que el nivel Low pase a Chase aunque el jugador esté dentro del círculo.

**Estados y transiciones.** Cada estado tiene una función `Set...State()` (se ejecuta una vez, al entrar: prepara velocidad, objetivo, temporizador) y una función `Enemy...()` (se ejecuta cada frame mientras dura el estado y comprueba las transiciones).

```csharp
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
        if (DetectPlayer() && CanDetectPlayer() && !StopMovementTrigger())
        {
            SetChaseState();
            return;
        }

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

        if (DetectPlayer() && CanDetectPlayer())
        {
            SetChaseState();
            return;
        }

        enemyMovement.SetJumpTrigger(JumpDetector());
    }

    // Chase Behaviour ---------------------------------------

    private void SetChaseState()
    {
        ChangeState(States.Chase);
        enemyMovement.ChangeSpeed(chaseSpeed);
    }

    private void EnemyChase()
    {
        if (StopMovementTrigger())
        {
            SetIdleState();
            return;
        }

        if (!DetectPlayer())
        {
            searchTimeCount += Time.deltaTime;

            if (searchTimeCount > searchTime)
            {
                SetIdleState();
                searchTimeCount = 0;
                return;
            }
        }

        float distance = enemyMovement.GetDistance();
        if (distance < attackDistance && currentIntelligenceLevel == IntelligenceLevel.High)
        {
            SetAttackState();
            return;
        }

        if (playerTransform != null) enemyMovement.SetTargetToPlayer(playerTransform);
        enemyMovement.SetJumpTrigger(JumpDetector());

    }

    // Attack Behaviour ---------------------------------------
    private void SetAttackState()
    {
        enemyAttack.RunAttack();
        ChangeState(States.Attack);
    }
    private void EnemyAttack()
    {
        if (!enemyAttack.isAttacking)
        {
            SetIdleState();
        }
    }
```

- **Idle**: velocidad 0 y un tiempo de espera aleatorio entre `minTime` y `maxTime`. Cada frame suma `Time.deltaTime` (temporizador); al superarlo pasa a **Patrol**. Si siente al jugador, puede detectarlo (Mid/High) y no hay obstáculo delante, pasa a **Chase**.
- **Patrol**: al entrar, `SetTarget(patrolRange)` elige un punto aleatorio a ±`patrolRange` de la posición inicial. Vuelve a **Idle** si encuentra un obstáculo o llega al punto (distancia < 0.1, transición por distancia). Si detecta al jugador, **Chase**. Mientras, `JumpDetector()` decide si salta.
- **Chase**: velocidad `chaseSpeed` y el objetivo pasa a ser la posición del jugador cada frame. Si deja de sentirlo, cuenta `searchTime` segundos antes de rendirse y volver a **Idle** (sigue yendo a la última posición conocida mientras). Si la distancia en X es menor que `attackDistance` y el nivel es High, **Attack**. Un obstáculo no saltable también lo devuelve a **Idle**.
- **Attack**: `RunAttack()` lanza la animación; el estado espera a que `isAttacking` vuelva a `false` (lo pone el Animation Event al final del ataque) y pasa a **Idle**.
- Cada `return` tras un cambio de estado evita que se evalúen más transiciones en el mismo frame.

**Sensores: raycasts y círculo de detección.**

```csharp
    private bool WallDetector()
    {
        int direction = enemyMovement.GetFaceDirection();
        Vector3 originPoint = transform.position + Vector3.up * centerOffset;

        bool wallDetect = Physics2D.Raycast(originPoint, Vector3.right * direction, wallStopDistance, collisionLayers);
        DebugRay(originPoint, Vector3.right * direction, wallStopDistance, wallDetect);

        return wallDetect;
    }

    private bool FallDetector()
    {
        int direction = enemyMovement.GetFaceDirection();
        Vector3 originPoint = transform.position + Vector3.up * centerOffset + Vector3.right * stepStopDistance * direction;

        bool fallDetect =  Physics2D.Raycast(originPoint, Vector3.down, fallingHeightLimit, collisionLayers);
        DebugRay(originPoint, Vector3.down, fallingHeightLimit, fallDetect);

        return fallDetect;
    }
    private bool JumpDetector()
    {
        int direction = enemyMovement.GetFaceDirection();

        Vector3 centerPoint = transform.position + Vector3.up * centerOffset;
        Vector3 topPoint = transform.position + Vector3.up * jumpHeightUnitsRequired;


        //Raycasts
        bool centerRaycast = Physics2D.Raycast(centerPoint, Vector3.right * direction, jumpDistanceRequired, collisionLayers);
        bool topRaycast = Physics2D.Raycast(topPoint, Vector3.right * direction, jumpDistanceRequired, collisionLayers);

        DebugRay(centerPoint, Vector3.right * direction, jumpDistanceRequired, centerRaycast);
        DebugRay(topPoint, Vector3.right * direction, jumpDistanceRequired, topRaycast);
        
        bool edgeDetect = false;
        if (!stopAtEdges)
        {
            Vector3 farEdgePoint = transform.position + Vector3.up * centerOffset + Vector3.right * jumpDistanceRequired * direction;
            edgeDetect = Physics2D.Raycast(farEdgePoint, Vector3.down, fallingHeightLimit, collisionLayers);
            DebugRay(farEdgePoint, Vector3.down, fallingHeightLimit, edgeDetect);
        }

        if (!topRaycast && centerRaycast || !FallDetector() && edgeDetect) return true;
        else return false;
    }

    private bool DetectPlayer()
    {
        //Array - Crea una lista de colliders. Todos los colliders que detecte quedan registrados
        Collider2D[] colliders = Physics2D.OverlapCircleAll(senseCenter.position, senseRadius);

        bool detectPlayer = false;

        for (int i = 0; i < colliders.Length; i++)
        {
            if (colliders[i].tag == "Player")
            {
                playerTransform = colliders[i].transform;
                detectPlayer = true;
            }
        }

        return detectPlayer;
    }

    private void OnDrawGizmosSelected()
    {
        Gizmos.DrawWireSphere(senseCenter.position, senseRadius);

        if(!Application.isPlaying)
        {
            Gizmos.color = colorRange;
            Gizmos.DrawSphere(transform.position, patrolRange);
        }

    }

    //-------------------------------------------------------------------------------------
    private void DebugRay(Vector3 origin, Vector3 direction, float distance, bool detectCollision)
    {
        if (detectCollision)
        {
            Debug.DrawRay(origin, direction * distance, Color.green);
        }
        else
        {
            Debug.DrawRay(origin, direction * distance, Color.red);
        }
    }


}
```

| Sensor | Rayo(s) | Devuelve `true` si… |
| --- | --- | --- |
| `WallDetector()` | Horizontal desde el centro (`centerOffset`), hacia donde mira, largo `wallStopDistance`. | Hay una pared delante. |
| `FallDetector()` | Vertical hacia abajo, desde un punto adelantado `stepStopDistance`, largo `fallingHeightLimit`. | **Hay suelo** delante (si es `false`, hay un precipicio más alto que `fallingHeightLimit`). |
| `JumpDetector()` | Dos horizontales (centro y a `jumpHeightUnitsRequired` de altura) de largo `jumpDistanceRequired`; y, si `stopAtEdges` es `false`, uno vertical a `jumpDistanceRequired` de distancia. | El rayo central choca y el alto no (obstáculo **bajo**, saltable), o no hay suelo justo delante pero sí al otro lado del hueco (precipicio **saltable**). |
| `DetectPlayer()` | `Physics2D.OverlapCircleAll` en `senseCenter` con radio `senseRadius`. | Algún collider del círculo tiene tag `Player`; guarda su `Transform` en `playerTransform`. |

- Todos los raycasts usan `collisionLayers` (Ground), así que solo "ven" el terreno, no al jugador ni a otros enemigos.
- La dirección sale de `enemyMovement.GetFaceDirection()`, de modo que los sensores siempre miran hacia delante.
- `DebugRay` dibuja cada rayo en la vista Scene: verde si choca, rojo si no.
- `OnDrawGizmosSelected` dibuja el círculo de detección y, fuera de Play, el rango de patrulla con el color de cada nivel.

#### `AdvancedEnemyMovement.cs`: el "cuerpo"
Es el mismo controlador de movimiento con velocidad, aceleración, gravedad y salto propios que el del jugador ([tema 17](17-movimiento-jugador.md)), pero sin leer el teclado: los "inputs" (`horizontalAxisInput`, `jumpInput`, `movementSpeed`) los escribe el StateController mediante funciones públicas. Ruta: `U06_Mecánicas/2024-25_U6_Enemy_v3/Assets/Scripts/Enemy/AdvancedEnemy/AdvancedEnemyMovement.cs`.

```csharp
    private void Start()
    {
        faceDirection = 1;
        startPosition = transform.position;
    }

    private void Update()
    {
        //Physics
        GroundCheck();

        //Movement
        UpdateMovement();

        //Animations
        UpdateAnimations();
    }


    //PlayerMovement Functions------
    public void ChangeSpeed(float newTargetSpeed)
    {
        movementSpeed = newTargetSpeed;
    }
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
    public int GetFaceDirection()
    {
        return faceDirection;
    }
    public void SetJumpTrigger(bool jumpTrigger)
    {
        jumpInput = jumpTrigger;
    }
    //Movimiento ---------------
    private void UpdateMovement()
    {
        if (stopMovement)
        {
            rb.velocity = Vector2.zero; 
            return; 
        }

        UpdateHorizontalVelocity();
        UpdateVerticalVelocity();
        
        Vector3 totalVelocity = hVelocity + vVelocity;

        rb.velocity = totalVelocity;
    }
    private void UpdateHorizontalVelocity()
    {

        if (horizontalAxisInput != 0)
        {
            UpdateDirection();

            horizontalSpeed = Mathf.MoveTowards(horizontalSpeed, movementSpeed * horizontalAxisInput, acceleration * Time.deltaTime);
        }
        else
        {
            horizontalSpeed = Mathf.MoveTowards(horizontalSpeed, 0, deceleration * Time.deltaTime);
        }

        if (isWallCollision)
        {
            horizontalSpeed = 0;
        }

        hVelocity = Vector3.right * horizontalSpeed;
    }
    // ...
    private void UpdateAnimations()
    {
        enemyAnimations.SetGroundCheck(isGrounded);
        enemyAnimations.SetMovementAnimations(Mathf.Abs(horizontalSpeed), verticalSpeed);
    }
}
```

- `startPosition` se guarda en `Start`: la patrulla siempre se hace alrededor del punto de partida.
- `SetTarget` / `SetTargetToPlayer` fijan el destino y convierten la diferencia en X en una dirección -1 / +1 con `Mathf.Sign`: es el equivalente al `Input.GetAxisRaw("Horizontal")` del jugador.
- `GetDistance()` mide solo en el eje X (pone la Y a 0), que es lo que importa en un plataformas.
- En Idle no se cambia la dirección, sino `ChangeSpeed(0)`: `MoveTowards` lleva la velocidad hacia 0 con aceleración, y el enemigo frena suavemente.
- `stopMovement` (lo activa el ataque) congela el Rigidbody2D mientras dura el golpe.
- Partes omitidas (`// ...`): `UpdateDirection` (voltea el sprite con `localScale`), gravedad, salto con `jumpForce` si `jumpInput && isGrounded`, y `GroundCheck` con `Physics2D.OverlapCircle`; iguales que en el movimiento del jugador.

#### `AdvancedEnemyAttack.cs`, `AdvancedEnemyAnimations.cs` y el Animation Event
El ataque se coordina con la animación: el script la lanza y la propia animación avisa cuando termina.

```csharp
public class AdvancedEnemyAttack : MonoBehaviour
{
    public AdvancedEnemyAnimations animator;
    public AdvancedEnemyMovement enemy;

    [Header("Weapon Settings")]
    public float swordDamage;

    public bool isAttacking;

    public void RunAttack()
    {
        //Si detecta el input y NO está atacando
        if (!isAttacking && enemy.isGrounded)
        {
            //Animación de ataque
            animator.StartAttack();
        }
    }

    public void AttackBheviour(bool isAttacking)
    {
        this.isAttacking = isAttacking; //Sirve para bloquear el input cuando está atacando


        //EnemyAnimation decide si ataca o no
        enemy.stopMovement = isAttacking;
    }


    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.tag == "Player")
        {
            PlayerData playerData = collision.GetComponent<PlayerData>();
            //Funcion de recibir daño del player
            playerData.UpdatePlayerHealth(-swordDamage);            

            //Retroceso aplicado al player
            //Rigidbody2D enemyRB = collision.GetComponent<Rigidbody2D>();
            //enemyRB.AddForce(transform.right * 4 * enemy.faceDirection, ForceMode2D.Impulse);
        }
    }


}
```

```csharp
public class AdvancedEnemyAnimations : MonoBehaviour
{
    //Este script es una alternativa y soluciona el problema de NO tener el animator en el padre de toda la jerarquía.
    //¿Cómo funciona?
    //      0. Al estar situado por debajo del objeto principal junto con el animator, se puede utilizar "GetComponent" para asignarlo directamente.
    //      1. Acceder a este script "PlayerAnimations" desde "PlayerMovement" y "PlayerAttack" --> Porque sé que esos scripts tienen los parámetros que necesito asignar
    //      2. Una vez se tiene acceso, se puede ejecutar cada función donde corresponda.
    //      3. Al llamar a la función, si tiene parámetros, deben incluirse.
    //      4. En caso del ataque, se añade otra función para que ejecute el "AttackBehaviour" mediante un acceso a "PlayerAttack"

    private Animator animator;
    private AdvancedEnemyAttack enemyAttack;

    private void Awake()
    {
        animator = GetComponent<Animator>();

        //Acceso al padre
        enemyAttack = GetComponentInParent<AdvancedEnemyAttack>();
    }

    public void SetMovementAnimations(float xSpeed, float ySpeed)
    {
        animator.SetFloat("xSpeed", xSpeed);
        animator.SetFloat("ySpeed", ySpeed);
    }

    public void SetGroundCheck(bool isGrounded)
    {
        animator.SetBool("isGrounded", isGrounded);
    }

    public void SetJumpTrigger()
    {
        animator.SetTrigger("jump");
    }

    //Run in an animation
    public void StartAttack() //Lo llama el script
    {
        enemyAttack.AttackBheviour(true);
        animator.SetTrigger("attack");
    }
    public void StopAttack()//Lo llama la animación
    {
        enemyAttack.AttackBheviour(false);
    }
}
```

- `RunAttack()` solo ataca si no está ya atacando y está en el suelo; llama a `StartAttack()`, que pone `isAttacking = true`, para el movimiento y dispara el trigger `attack`.
- El clip `Enemy_Attack` tiene un **Animation Event** que llama a `StopAttack()` al final (t ≈ 0.87 s): pone `isAttacking = false` y libera el movimiento. Entonces `EnemyAttack()` del StateController detecta el cambio y vuelve a Idle.
- `AdvancedEnemyAnimations` vive en el hijo `Enemy_Animator` (donde está el Animator, para que el Animation Event lo encuentre) y llega a los scripts del padre con `GetComponentInParent`.
- El daño al jugador se hace en `OnTriggerEnter2D` cuando la espada (BoxCollider2D trigger, hijo del enemigo) toca al Player: resta `swordDamage` con `PlayerData.UpdatePlayerHealth`.

> [!NOTE] Ampliación
> Los collider hijos de un objeto con Rigidbody2D envían sus mensajes `OnTriggerEnter2D` a los scripts del objeto que tiene el Rigidbody2D; por eso `AdvancedEnemyAttack`, en la raíz, recibe el contacto de la `Sword`. El mismo mensaje llega también desde el trigger del hijo `DamageTrigger`.

#### `AdvancedEnemyData.cs` y `DamageTrigger.cs`
Vida del enemigo y daño por contacto.

```csharp
public class AdvancedEnemyData : MonoBehaviour
{
    [Header("Enemy Health Settings")]
    public float initialEnemyHealth = 100;
    public float actualEnemyHealth;

    private void Start()
    {
        actualEnemyHealth = initialEnemyHealth;
    }

    public void UpdateEnemyHealth(float value)
    {
        actualEnemyHealth += value;

        //Cuando la vida sea menor o igual a 0 --> Player muere
        if (actualEnemyHealth <= 0)
        {
            //Destruir el objeto supone eliminarlo de la escena para siempre
            Destroy(gameObject);
        }
    }
}
```

```csharp
public class DamageTrigger : MonoBehaviour
{
    [Header("Damage Settings")]
    public float damage = 10;

    private void OnTriggerEnter2D(Collider2D collision)
    {
        //Si detecta el "Player" hace daño
        if (collision.tag == "Player")
        {
            PlayerData playerData = collision.GetComponent<PlayerData>();

            //Do damage
            playerData.UpdatePlayerHealth(-damage);
        }
    }
}
```

- `PlayerAttack` (del jugador) llama a `UpdateEnemyHealth(-swordDamage)` al golpear un collider con tag `Enemy` y le aplica un empujón con `AddForce`; a 0 de vida, el enemigo se destruye.
- El hijo `DamageTrigger` del enemigo tiene `damage = 1000`: tocar el cuerpo del enemigo mata al jugador, que reaparece en su checkpoint (`PlayerData.RespawnPlayer`).

#### `BasicEnemyStateController.cs`: primera IA solo con Idle y Patrol (`Enemy_v2`)
En `Enemy_v2` hay una versión mínima de la máquina de estados, el paso previo antes de añadir Chase y Attack. No está asignada a ningún prefab (la escena `BasicEnemy.unity` usa el prefab `AdvancedEnemy`), pero muestra la estructura básica. Ruta: `U06_Mecánicas/2024-25_U6_Enemy_v2/Assets/Scripts/Enemy/BasicEnemy/BasicEnemyStateController.cs`.

```csharp
    public enum States
    {
        Idle,
        Patrol,
    }

    public States currentState;


    public int setDirection;
    public int lastDirection;
    // ...
    private void Start()
    {
        setDirection = 1;
        lastDirection = setDirection;
        idleTime = Random.Range(minTime, maxTime);

        enemyMovement.ChangeSpeed(patrolSpeed);
    }

    void Update()
    {
        //Esta línea representa los "inputs" del enemigo para que se mueva o salte
        enemyMovement.UpdateInputs(setDirection);

        EnemyStateMachineBehaviour();
    }

    private void EnemyStateMachineBehaviour()
    {
        switch (currentState)
        {
            case States.Idle:
                EnemyIdle();
            break;
            case States.Patrol:
                EnemyPatrol();
                break;
        }
    }

    private void EnemyIdle()
    {
        idleTimeCount += Time.deltaTime;

        if (idleTimeCount > idleTime)//Temporizador
        {
            setDirection = lastDirection * -1;
            ChangeState(States.Patrol);
            enemyMovement.ChangeSpeed(patrolSpeed);

            idleTimeCount = 0;
        }
    }
    private void EnemyPatrol()
    {
        if (WallDetector() || !FallDetector())
        {
            lastDirection = setDirection;
            setDirection = 0;
            idleTime = Random.Range(minTime, maxTime);
            ChangeState(States.Idle);
        }
    }
    private void ChangeState(States newState)
    {
        currentState = newState;
    }
```

- Aquí la dirección es un "input" directo: `setDirection` (1, -1 o 0) se envía cada frame con `UpdateInputs(setDirection)` (en `Enemy_v2`, `AdvancedEnemyMovement.UpdateInputs(int direction)` simplemente hace `horizontalAxisInput = direction`).
- **Patrol** camina hasta encontrar una pared o un precipicio; entonces guarda la dirección en `lastDirection`, se para (`setDirection = 0`) y pasa a **Idle**.
- **Idle**, al acabar el temporizador, invierte la dirección (`lastDirection * -1`) y vuelve a **Patrol**: el enemigo va y viene entre dos obstáculos.
- `WallDetector()`/`FallDetector()` son los de la versión avanzada, pero usando `setDirection` como dirección del rayo.

> [!TIP] Alternativa (`Enemy` v1, 2024-25)
> El primer `AdvancedEnemyStateController` (proyectos `Enemy` y `Enemy_v2`) ya tiene los cuatro estados, pero sin niveles de inteligencia ni rango de patrulla: mantiene la patrulla de ida y vuelta con `setDirection` y envía también el salto como input, `enemyMovement.UpdateInputs(setDirection, JumpDetector());`. En Chase calcula la dirección hacia el jugador así:
> ```csharp
> //Calcular enemy position y distancia - Y será igual a 0, nos quedamos solo con la X
> Vector2 enemyPosition = transform.position.x * Vector2.right;
> Vector2 playerPosition = playerTransform.position.x * Vector2.right;
>
> float distance = Vector2.Distance(enemyPosition, playerPosition);
>
> setDirection = (int)Mathf.Sign(playerPosition.x - enemyPosition.x);
> ```
> y al terminar el ataque vuelve a **Chase** (`ChangeState(States.Chase);`), como en el diagrama de la presentación. La v3 cambia a patrulla por punto objetivo (`SetTarget`), agrupa cada entrada de estado en `Set...State()` y saca los sensores de dirección a `GetFaceDirection()`.

### Cómo funciona

```mermaid
stateDiagram-v2
    [*] --> Idle: Start / SetIdleState()
    Idle --> Patrol: idleTimeCount > idleTime
    Patrol --> Idle: StopMovementTrigger() o GetDistance() < 0.1
    Idle --> Chase: DetectPlayer() y CanDetectPlayer() y sin obstáculo (Mid/High)
    Patrol --> Chase: DetectPlayer() y CanDetectPlayer() (Mid/High)
    Chase --> Idle: StopMovementTrigger() o sin jugador durante searchTime
    Chase --> Attack: distancia < attackDistance (solo High)
    Attack --> Idle: isAttacking == false (Animation Event StopAttack)
```

1. **Awake**: el StateController cachea `AdvancedEnemyMovement` y `AdvancedEnemyAttack`; `AdvancedEnemyAnimations` cachea el Animator y el `AdvancedEnemyAttack` del padre.
2. **Start**: el StateController entra en Idle (`SetIdleState`); el movimiento guarda `startPosition`; `AdvancedEnemyData` inicializa la vida.
3. **Update** (cada frame):
   - `AdvancedEnemyStateController.Update` elige el `switch` de su nivel de inteligencia y ejecuta la función del estado actual: lanza los sensores (raycasts, `OverlapCircleAll`), comprueba transiciones y envía velocidad, objetivo y salto al movimiento.
   - `AdvancedEnemyMovement.Update` comprueba el suelo, calcula la velocidad horizontal (aceleración hacia `movementSpeed * horizontalAxisInput`) y vertical (gravedad y salto), la asigna a `rb.velocity` y actualiza los parámetros del Animator.
4. **Ataque**: `SetAttackState` → `RunAttack` → `StartAttack` (`isAttacking = true`, `stopMovement = true`, trigger `attack`) → la espada toca al jugador (`OnTriggerEnter2D`, daño) → Animation Event `StopAttack` (`isAttacking = false`) → `EnemyAttack` vuelve a Idle.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Inteligencia artificial | Sistema que realiza tareas que requieren inteligencia humana (aprender, razonar, resolver problemas, decidir). |
| NPC | Personaje no jugador cuyo comportamiento se programa para percibir el entorno e interactuar con él. |
| Máquina de estados | Estructura que separa el comportamiento en estados (Idle, Patrol, Chase, Attack) y transiciones con condiciones. |
| Transición | Cambio de estado cuando se cumple una condición de tiempo, de detección o de distancia. |
| `enum` | Tipo con una lista de valores con nombre (internamente `int` desde 0); aquí, `States` e `IntelligenceLevel`. |
| `switch` | Condicional que ejecuta el `case` que coincide con el valor; cada caso termina en `break`; `default` para el resto. |
| Raycast | Rayo con origen, dirección y longitud que devuelve `true` si choca con un collider de las layers indicadas. |
| `Physics2D.OverlapCircleAll` | Devuelve todos los colliders dentro de un círculo; aquí, el "sentido" del enemigo para detectar al Player. |
| Pathfinding | Cálculo del mejor camino evitando obstáculos sobre una *mesh* de navegación. |
| Animation Event | Llamada a una función desde un fotograma de un clip de animación (`StopAttack`). |

## Errores comunes
- Las transiciones son la parte del sistema donde más errores se producen: hay que contemplar todas las condiciones posibles (presentación).

> [!NOTE] Ampliación
> - Los `return` después de cada cambio de estado son importantes: sin ellos se podrían evaluar dos transiciones en el mismo frame.
> - El proyecto compara tags con `colliders[i].tag == "Player"`; `CompareTag("Player")` hace lo mismo sin crear un string nuevo.
> - Si los raycasts no detectan nada, revisar que `collisionLayers` incluya la layer Ground del terreno.
