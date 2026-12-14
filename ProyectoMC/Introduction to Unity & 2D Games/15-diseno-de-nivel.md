# 15 · Diseño de nivel

> **Fuentes:** presentaciones `U07_GDD y Diseño de Nivel/2022-23_U7_DiseñoDeNivel.pptx`, `U07_GDD y Diseño de Nivel/2023-24_Unidad 7 - DiseñoDeNivel.pptx`, `U05_Diseño de videojuegos/2024-25_Unidad 5 - DiseñoDeNivel.pptx`, `U07_GDD y Diseño de Nivel/2021-22_U7_DiseñoDeNivel.pptx` · proyecto `U07_GDD y Diseño de Nivel/2021-22_U7_LevelDesign` · Unity 2020.3.30f1
> **Versiones:** base 2022-23 (presentación más completa: 25 diapositivas y ejercicio con diseño general + específico) · 2023-24 y 2024-25: idénticas a 2022-23 salvo el ejercicio, que se reduce a un solo documento con cuadrícula; 2024-25 añade la referencia videogamemaps.net · añadido de 2021-22: temáticas de nivel más comunes, "verbo de acción primaria", caminos alternativos, ideas de variedad y el único proyecto Unity (plataformas y trampas)
> **Anterior:** [14 · Game Design Document (GDD)](14-gdd.md) · **Siguiente:** [16 · Físicas 2D: Rigidbody y colisiones](16-fisicas-2d.md)

## Objetivos
- Definir qué es un nivel y distinguir sus tipos (rondas, oleadas, fases, actos, mapas, mundos).
- Aplicar las técnicas básicas del diseño de nivel: guiar al jugador, curva de dificultad, conexión narrativa–gameplay y estímulos.
- Seguir el proceso de diseño: mapa del mundo, niveles, objetivos, métricas y elementos con leyenda.
- Dibujar un nivel 2D a escala sobre cuadrícula y llevarlo a Unity con Tilemap o SpriteShape.
- Entender los scripts de plataformas y trampas del proyecto de ejemplo (plataforma que cae, que se hunde, móvil, pinchos, pilar aplastante y bola de lava).

## Teoría

### ¿Qué es un nivel?
Un nivel es **un entorno en el que los jugadores progresan y avanzan mediante el uso de mecánicas, sus habilidades y su experiencia, sobrepasando diferentes obstáculos**. Pero la palabra se usa con otros sentidos:
- Una ubicación o un entorno.
- Una zona basada en una habilidad específica (un espacio físico del juego pensado para una experiencia concreta).
- Rondas, oleadas o fases.
- Capítulos o actos.
- La experiencia del jugador (la progresión, o el rango del jugador según su experiencia, curso 2021-22).

| Tipo de nivel | Descripción |
| --- | --- |
| Rondas | Se realiza la misma acción de forma continuada. |
| Oleadas | Suelen hacer referencia al combate contra grupos de enemigos. |
| Fases | Describen más la experiencia; la diferencia la marca sobre todo la zona. |
| Actos o capítulos | Los usan los juegos centrados en la narrativa. |
| Mapas | Nombre de la localización. |
| Mundos | Agrupan niveles relacionados. |

Temáticas de nivel más comunes (curso 2021-22): espacio exterior, fuego/hielo, mazmorra/caverna/tumba, industrias, jungla, casa encantada/cementerio, piratas, urbano, estación espacial y alcantarilla.

### Objetivo del diseño de nivel
El diseño de nivel busca, a partir del gameplay, que el jugador **se divierta, se entretenga e incluso sienta ciertas emociones**. Para lograrlo hay que conocer técnicas relacionadas con la psicología del jugador:
1. Guiar al jugador.
2. Generar una curva de dificultad, aprendizaje y práctica.
3. Conectar narrativa y gameplay.
4. Usar estímulos.

El curso 2021-22 añade otros dos puntos: introducir **conceptos que el jugador debe asimilar y aprender** (mecánicas y obstáculos) y **dar variedad** mediante elementos visuales, obstáculos y eventos.

#### Guiar al jugador
La referencia habitual es **Disneyland**: el parque se dividía en mundos, y en cada uno los elementos no solo guiaban a los visitantes, también les decían en qué mundo estaban. En un videojuego se busca lo mismo:
- Diferenciar zonas con los elementos del nivel.
- Usar estímulos para llevar al jugador por el recorrido diseñado.
- Usar **"Winnies"** (también escrito *Wennies*): Walt Disney quería un puesto de perritos al final de cada calle para incentivar el avance. En un nivel, un winnie es un elemento que llama la atención del jugador y lo guía hacia el siguiente punto.

![Mapa original de Disneyland (1955), dividido en zonas](img/15/disneyland-mapa.png)

#### Curva de dificultad
Combinando los elementos y mecánicas disponibles hay que generar progreso y evitar que el jugador **se frustre o se aburra**. El jugador debe aprender:
- Enseñarle nuevas habilidades.
- Ayudarle a ponerlas en práctica (y ponerlas a prueba, curso 2021-22).
- Combinar y acumular habilidades.
- Adaptar la dificultad del nivel, combinando mecánicas y obstáculos, a su progreso.

#### Conexión entre gameplay y narrativa
La narrativa debería progresar a la vez que el gameplay: conseguir habilidades nuevas, descubrir zonas o la aparición de nuevos obstáculos y enemigos debería corresponderse con la historia. Además de guiar al jugador, ayuda a que se identifique con el protagonista y se sienta parte de su evolución.

#### Estímulos
Todo ser humano reacciona inconscientemente a los estímulos de su entorno. El diseño de nivel lo aprovecha para destacar partes del mundo y guiar al jugador. Estímulos típicos: **luces, colores, sonidos, partículas y coleccionables**.

### Cómo diseñar un nivel
Partes del proceso, de lo general a lo específico:

```mermaid
flowchart LR
    A[Mapa del mundo] --> B[Niveles y partes importantes]
    B --> C[Objetivo de cada nivel]
    C --> D[Métricas]
    D --> E[Elementos del nivel + leyenda]
    E --> F[Dibujo a escala en cuadrícula]
```

![Niveles de Super Mario dibujados sobre papel cuadriculado](img/15/nivel-cuadricula.png)

- **Mapa del mundo:** mapa general en el que se basa el juego; crea la conexión entre todos los niveles. Se empieza por lo general y después se va a lo específico.

  ![Ejemplo de mapa del mundo con los niveles numerados](img/15/mapa-mundo.png)

- **Niveles:** definir cada nivel que tendrá el mundo (o cada parte de él) y nombrarlo de manera **funcional, ingeniosa, descriptiva o como ubicación**.
- **Objetivos de cada nivel:** definir el objetivo supone definir qué tipo de narrativa tendrá.

  | Objetivo | Narrativa basada en |
  | --- | --- |
  | Escapar o sobrevivir | La acción y la ubicación |
  | Explorar | La libertad de movimiento y la conversación |
  | Educar | La observación y la imitación |
  | Ofrecer una lección | Actuar de forma buena o mala |

- **Métricas:** se definen con antelación, porque sin ellas no se puede construir un nivel. Determinan, por ejemplo, cuántas unidades puede saltar el personaje. Hay que conocer todas las mecánicas que incluirá el nivel (curso 2021-22). En el proyecto de ejemplo, la escena `MovementTest` sirve precisamente para medir el movimiento del Player (ver más abajo).
- **Elementos del nivel:** se indican todos, con una **leyenda** y de forma visualmente entendible:
  - Punto de partida y punto final.
  - Puntos y ubicaciones importantes.
  - Ubicación de enemigos.
  - Mecanismos (puertas, teletransportadores, verjas, puzles…).
  - Obstáculos (trampas, zonas de efecto…).
  - Bonificaciones y potenciadores.
- **Cuadrícula:** el nivel se dibuja a escala sobre una cuadrícula.

### Consejos para un buen diseño de nivel
- **Definir la acción principal** del nivel: el "verbo de acción primaria" (curso 2021-22), la acción del jugador que define el nivel: saltar y correr, conducir, disparar, balancearse…
- **Guiar al jugador constantemente** (winnies).
- **Si parece aburrido (o demasiado largo), lo es:**
  - En 2D, cada **6-10 unidades** debe suceder algo (enemigos, un salto, un mecanismo…).
  - Eliminar por completo los caminos en línea recta.
  - No dejar mucha distancia entre obstáculos, enemigos y eventos; evitar los niveles vacíos (curso 2021-22).
  - Añadir caminos alternativos y premiar siempre al jugador por encontrarlos (curso 2021-22).
  - Añadir elementos visuales diferentes.
  - Determinar la curva de dificultad y el ritmo del nivel.
- **El jugador debe poder acceder a todas las localizaciones que se muestran:** si parece que puede ir a un sitio, debe poder ir.
- **Variedad entre niveles** (curso 2021-22): cambiar los modos, añadir mecánicas, enemigos u obstáculos nuevos; jugar con el color, el tiempo o el clima; cambiar la dirección del movimiento, añadir una zona de exploración, hacer retroceder al jugador; invertir tiempo en pequeños cambios en los sprites.

### Práctica: diseño de nivel de un videojuego 2D
Ejercicio de la presentación (versión 2022-23):

1. Crear **dos documentos de dibujo**: uno para el diseño de nivel **general** y otro para el **específico**.
2. **Diseño general:**
   - Trazar una línea recta y marcar el inicio y el final.
   - Sobre la línea, situar los puntos más importantes del nivel y a qué altura estarán.
   - Bajo la línea, determinar la curva de dificultad. Dividir el nivel en fases puede ayudar.
3. **Diseño específico:**
   - Crear una cuadrícula; el documento se extiende lo necesario.
   - Marcar el punto de inicio.
   - El player ocupa **1x1 o 1x2** casillas.
   - Todo va a escala y respetando las métricas.
   - Construir el nivel colocando las localizaciones importantes del diseño general.
   - Incluir todos los elementos y crear una leyenda.
4. **Integrar en Unity:** crear el nivel con **Tilemap o SpriteShape**, respetando la cuadrícula y organizando las capas. Primero el terreno, después los elementos y por último la decoración.

En 2023-24 y 2024-25 el ejercicio pide **un solo documento de dibujo** (se recomienda usar cuadrícula) con el diseño específico; desaparece el paso del diseño general.

Ejemplos de diseños de alumnos incluidos al final de la presentación:

![Diseño general: tira del nivel con inicio, fin, trampas, jefes y llaves](img/15/ejemplo-nivel-general.jpg)

![Diseño específico con leyenda: terreno, enemigos, trampas, plataformas, munición y jefes](img/15/ejemplo-nivel-leyenda.png)

![Diseño específico con leyenda: player, ítems, ítems falsos, enemigos, pinchos, puertas y plataformas](img/15/ejemplo-nivel-leyenda-2.png)

### Referencias
- Previsualizar niveles en 3D de juegos famosos: https://noclip.website/ y https://www.videogamemaps.net/ (este último, curso 2024-25).
- Primer nivel de Super Mario Bros: https://www.nesmaps.com/maps/SuperMarioBrothers/SuperMarioBrosWorld1-1Map.html y el análisis de Extra Credits https://www.youtube.com/watch?v=ZH2wGpEZVgE
- Primer nivel de Donkey Kong Country: https://www.snesmaps.com/maps/DonkeyKongCountry/DonkeyKongCountryLevel01Map.html

## Ejemplo práctico: kit de plataformas y trampas (2021-22)
El único proyecto del tema es de 2021-22. Es un kit para montar niveles de plataformas 2D: un Player con métricas fijas, una cámara que lo sigue y prefabs de plataformas, trampas y coleccionables listos para colocar. Usa el Input Manager clásico y SpriteShape para el terreno.

### Objetos de la escena
Escenas: `Metrics/MovementTest` (la única en Build Settings), `Metrics/PlatformsTest`, `Metrics/Platforms&Hazards` y `Level_1`, `Level_2`, `Level_3`.
- **MovementTest:** solo la Main Camera, un terreno SpriteShape (`Terrain_00`, layer Ground, PolygonCollider2D) y el Player. Sirve para probar las métricas de movimiento.
- **PlatformsTest:** piezas modulares de terreno (`Terrain1..3`, `Terrain1b..3b`), plataformas (`Platform1..3`) y aire (`Air1..3`). Son SpriteRenderer con BoxCollider2D en la layer Ground (el aire no tiene collider) y un hijo `ActionPoint` (SpriteRenderer).
- **Platforms&Hazards:** escena de prueba con un terreno SpriteShape, una moneda y una instancia de cada plataforma y trampa.
- **Level_1/2/3:** plantillas vacías con objetos separadores (`-----Terrain`, `-----Platforms`, `-----Hazards`, `-----Enemies`, `-----Air`), la Main Camera con CamFollow y el Player. El alumno construye ahí su nivel.

Prefabs:
- **Main Camera:** CamFollow (`camOffset = (0, 2, -15)`, `smoothTime = 0.2`).
- **Coin:** SpriteRenderer, BoxCollider2D (Is Trigger), Collectable (`collectableValue = 0` en la escena).
- **FallingPlatform** (layer Ground): BoxCollider2D, Rigidbody2D (Kinematic), FallingPlatform (`fallingSpeed = 10`, `timeOffset = 0.3`, `respawnTime = 4`, `frequency = 100`, `amplitude = 0.2`).
- **SinkPlatform** (layer Ground): BoxCollider2D, Rigidbody2D (Kinematic), SinkingPlatform (`sinkSpeed = 10`, `returnSpeed = 1`).
- **PlatformSystem:** Rigidbody2D (Kinematic), PlatformSystem (`speed = 2`, `restTime = 1`); hijos `DirectionalPlatform` (layer Ground, BoxCollider2D), `PointA` y `PointB` (transforms vacíos).
- **SpikesSystem:** Rigidbody2D (Kinematic), SpikeSystem (`speed = 40`, `respawnTime = 1`); hijos `Trigger` (BoxCollider2D, Is Trigger) y `Spike` (SpriteShape con PolygonCollider2D).
- **SmashingPillarSystem:** Rigidbody2D (Kinematic), SmashingStone (`speed = 50`, `returnSpeed = 3`, `restTime = 2`); hijos `SmashingPoint` (transform vacío) y `Pillar` (SpriteRenderer, un BoxCollider2D sólido y otro Is Trigger).
- **LavaBall:** CircleCollider2D (Is Trigger), TrailRenderer, LavaBall (`gravity = -10`, `jumpForce = 10`, `jumpTime = 1`).
- **MortalGas:** BoxCollider2D (Is Trigger) y un script con `damageTime = 1` y `damage = 5`, pero **ese script no está en el proyecto** (falta el `.cs`).
- **Enemy1/2/3:** solo SpriteRenderer, sin comportamiento.

### Construcción del Player
Prefab `Player` (tag Player):
1. Rigidbody2D con `Gravity Scale = 4` y CircleCollider2D.
2. Hijo `GroundCheck` (transform vacío en los pies) e hijo `Player_Sprite` (SpriteRenderer).
3. Player (`life = 100`, `coins = 0`).
4. PlayerMovmement (`playerAcceleration = 250`, `playerDeceleration = 100`, `maxSpeed = 9`, `jumpForce = 14.5`, `groundRad = 0.3`, `groundLayer` = Ground, `groundCheck` → GroundCheck).

Estos valores son las **métricas** del personaje: todo el nivel (alturas de salto, huecos) se diseña a partir de ellos.

> [!NOTE] Ampliación
> Con salto por velocidad inicial, la altura máxima es aproximadamente `v² / (2·g)`. Con `jumpForce = 14.5` y gravedad `9.81 × 4 = 39.24`, el Player sube unas 2,7 unidades, es decir, salva desniveles de 2 casillas pero no de 3. Es el tipo de dato que conviene medir en `MovementTest` antes de dibujar el nivel.

### Scripts

#### `PlayerMovmement.cs`
Movimiento horizontal con aceleración y deceleración, giro del sprite, salto simple con detección de suelo y un Raycast que evita que el Player se quede pegado a las paredes.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerMovmement : MonoBehaviour
{
    private Rigidbody2D rb;

    [Header("Horizontal Movement")]
    public float playerAcceleration;
    public float playerDeceleration;
    public float maxSpeed;
    private bool faceRight = true;
    private float playerDirection;

    [Header("Vertical Movement")]
    public float jumpForce;

    private float speedX, speedY;

    [Header("Input")]
    private float xAxis;
    private bool jumpButton;

    [Header("Ground Detect")]
    public Transform groundCheck;
    public float groundRad;
    public LayerMask groundLayer;


    private void Awake()
    {
        rb = GetComponent<Rigidbody2D>();
    }
    private void Update()
    {
        GetInput();
        SimpleJump();
    }
    private void FixedUpdate()
    {
        MovePlayer();
    }
    private void GetInput()
    {
        xAxis = Input.GetAxisRaw("Horizontal");
        jumpButton = Input.GetButtonDown("Jump");
    }
    //------------------xAxis---------------------
    //----------------MOVEMENT--------------------
    public void MovePlayer()
    {
        Direction();

        if (Mathf.Abs(xAxis) > 0.1f && !StopMovement())
        {
            speedX += xAxis * playerAcceleration * Time.fixedDeltaTime;
            speedX = Mathf.Clamp(speedX, -maxSpeed, maxSpeed);
        }
        else speedX = Mathf.MoveTowards(speedX, 0, Time.fixedDeltaTime * playerDeceleration);

        rb.velocity = new Vector3(speedX, rb.velocity.y);
    }
    private void Direction()
    {
        if (Mathf.Abs(xAxis) > 0.1f) playerDirection = xAxis;
        if (faceRight && xAxis < 0) Flip();
        if (!faceRight && xAxis > 0) Flip();
    }
    private void Flip()
    {
        faceRight = !faceRight;
        transform.Rotate(0, 180, 0);
    }
    //------------------yAxis---------------------
    //----------------JUMP--------------------
    public void SimpleJump()
    {
        if (jumpButton && GroundCheck()) rb.velocity = new Vector2(rb.velocity.x, jumpForce);
    }
    //----------------CHECKERS--------------------
    private bool GroundCheck()
    {
        return Physics2D.OverlapCircle(groundCheck.position, groundRad, groundLayer);
    }
    public bool StopMovement()
    {
        Vector2 pos;
        if (GroundCheck()) pos = new Vector2(transform.position.x, transform.position.y + 1f);
        else pos = new Vector2(transform.position.x, transform.position.y + 0.1f);

        return Physics2D.Raycast(pos, Vector2.right * playerDirection, 0.55f, groundLayer);
    }

    private void OnDrawGizmos()
    {
        Vector2 pos;
        if (GroundCheck()) pos = new Vector2(transform.position.x, transform.position.y + 1f);
        else pos = new Vector2(transform.position.x, transform.position.y + 0.1f);

        Gizmos.color = Color.green;
        Gizmos.DrawWireSphere(groundCheck.position, groundRad);
        Gizmos.DrawLine(pos, pos + (Vector2.right * playerDirection * 0.7f));
    }
}
```

**Cómo funciona:**
- **Entrada en `Update`, física en `FixedUpdate`:** `GetInput()` lee `Input.GetAxisRaw("Horizontal")` y `Input.GetButtonDown("Jump")` cada frame (los `GetButtonDown` solo duran un frame, por eso no se leen en `FixedUpdate`). `SimpleJump()` también va en `Update`, justo después de leer la entrada, y `MovePlayer()` se ejecuta en `FixedUpdate`.
- **Aceleración:** mientras hay entrada, `speedX` crece `xAxis * playerAcceleration * Time.fixedDeltaTime` y se limita con `Mathf.Clamp` a `±maxSpeed`. Sin entrada (o si hay pared delante), `Mathf.MoveTowards` la lleva a 0 a ritmo `playerDeceleration`. Solo se sobrescribe la `x` de `rb.velocity`; la `y` la gestiona la gravedad.
- **Giro:** `Direction()` guarda la última dirección (`playerDirection`) y llama a `Flip()`, que rota el transform 180° en Y, cuando la entrada contradice `faceRight`.
- **Salto:** si se pulsa Jump y `GroundCheck()` es verdadero, fija `rb.velocity.y = jumpForce`. `GroundCheck()` es un `Physics2D.OverlapCircle` en `groundCheck.position` con radio `groundRad`, filtrado por `groundLayer`.
- **`StopMovement()`:** lanza un Raycast de 0,55 unidades en la dirección de avance contra la layer Ground (desde 1 unidad de altura si está en el suelo, 0,1 si está en el aire). Si choca, no se acelera hacia la pared, y así el Player no se queda "colgado" en ella por fricción.
- **`OnDrawGizmos()`** dibuja el círculo de suelo y la línea del Raycast en la vista Scene para ajustar las métricas.

#### `Player.cs`
Estadísticas del Player (vida y monedas), con un parpadeo rojo al recibir daño.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Player : MonoBehaviour
{
    [Header("Stats")]//Sirve para ordenar el inspector
    public float life;
    public int coins;
    //Es posible que los "Stats" deban ser públicos porque necesitaremos tener acceso a ellos desde otros sitios.

    //Color
    private SpriteRenderer sprite;
    private Color defaultColor;

    private void Start()
    {
        sprite = GetComponentInChildren<SpriteRenderer>();
        defaultColor = sprite.color;
    }

    public void Damage(float damage)
    {
        life -= damage;
        //Cambio de color
        sprite.color = Color.red;
        Invoke(nameof(SetDefaultColor), 0.1f);//Lo devuelvo a default en 0.1 s

        //Muere
        if(life <= 0)
        {
            Destroy(gameObject);
        }
    }
    public void CountCoins(int value)
    {
        //coins++ ---> si solo añade uno bastaria con ejecutar esto
        coins += value;
    }

    private void SetDefaultColor()
    {
        sprite.color = defaultColor;
    }
}
```

**Cómo funciona:** en `Start` cachea el SpriteRenderer del hijo y su color original. `Damage()` resta vida, pinta el sprite de rojo y con `Invoke(nameof(SetDefaultColor), 0.1f)` lo devuelve a su color 0,1 s después; si `life <= 0` destruye al Player. `CountCoins()` suma el valor de la moneda. Son métodos públicos para que los llamen otros scripts (Collectable).

> [!NOTE]
> En los scripts del proyecto ninguna trampa llama a `Damage()`: las trampas solo escriben `Debug.Log("Damage")`. Probablemente lo usaba el script de `MortalGas` (campos `damage` y `damageTime`), que no está en el proyecto.

#### `CamFollow.cs`
Cámara que sigue al Player con suavizado y un desplazamiento fijo.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CamFollow : MonoBehaviour
{
    public Transform player;
    public Vector3 camOffset = new Vector3(0, 2, -15);
    [Range(0.01f,1f)]
    public float smoothTime = 0.2f;

    private Vector3 velocity;

    private void FixedUpdate()
    {
        FollowPlayer();
    }
    private void FollowPlayer()
    {
        Vector3 playerPos = player.position + camOffset;
        float playerDist = Vector3.Distance(transform.position, playerPos);
        
        transform.position = Vector3.SmoothDamp(transform.position, playerPos, ref velocity, smoothTime * Time.fixedDeltaTime / playerDist);
        //transform.position = Vector3.Lerp(transform.position, playerPos, smoothTime * Time.fixedDeltaTime);
    }
}
```

**Cómo funciona:** en cada `FixedUpdate` calcula la posición deseada (`player.position + camOffset`, es decir, 2 unidades por encima y a -15 en Z) y se acerca a ella con `Vector3.SmoothDamp`, que guarda su estado en `velocity` (por eso se pasa con `ref`). El tiempo de suavizado se divide entre la distancia al objetivo, así que cuanto más lejos está la cámara, más rápido lo alcanza. La línea comentada muestra la alternativa con `Vector3.Lerp`. Se ejecuta en `FixedUpdate` para ir al mismo ritmo que el Rigidbody2D del Player.

#### `Collectable.cs`
Moneda que suma su valor al Player y desaparece.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Collectable : MonoBehaviour
{
    [Header("Coins")]//Sirve para ordenar el inspector
    public int collectableValue;

    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.tag == "Player")
        {
            collision.GetComponent<Player>().CountCoins(collectableValue);
            Destroy(gameObject);
        }
    }
}
```

**Cómo funciona:** el collider de la moneda es Is Trigger; cuando entra un objeto con tag `Player`, obtiene su componente `Player`, llama a `CountCoins(collectableValue)` y se destruye. El Rigidbody2D necesario para el trigger lo aporta el Player.

#### `FallingPlatform.cs`
Plataforma que tiembla al pisarla, cae acelerando y reaparece en su sitio.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class FallingPlatform : MonoBehaviour
{
    //Usa FixedUpdate y Time.fixedDeltaTime si lo crees conveniente,
    //las físicas funcionan mejor con "fixed" pero es más costoso.
    //Recuerda que transform.position y rigidbody.transform.position es lo mismo,
    //pero el Rigidbody se calcula antes por pertenecer a las físicas.

    private Vector3 startPosition;

    [Header("Speed")] //Sirve para ordenar el inspector
    public float fallingSpeed;
    private float acceleration;

    [Header("Time")]
    public float timeOffset;
    public float respawnTime;
    private float timer;

    [Header("Oscilation")]
    public float frequency;
    public float amplitude;

    private bool detectPlayer;

    private void Start()
    {
        startPosition = transform.position;
    }
    private void Update()
    {
        if (detectPlayer) PlatformBehaviour();
    }
    private void PlatformBehaviour()
    {
        timer += Time.deltaTime;

        //Oscila en la posición.
        if (timer < timeOffset)
        {
            //Oscilación y = A*sin(wt) ---> y es el "multiplicador" que aplicamos al vector.
            transform.position = startPosition + Vector3.right * (amplitude * Mathf.Sin(Time.time * frequency));
        }
        //Cae - Movimiento acelerado.
        else if (timer > timeOffset && timer < respawnTime)
        {
            acceleration += fallingSpeed * Time.deltaTime;
            //Recuerda, ha de caer. El resultado ha de ser negativo.
            transform.position += Vector3.down * acceleration * Time.deltaTime;
        }
        //Respawn - Importante resetear todas las variables que se acumulan.
        else if (timer > respawnTime)
        {
            RespawnPlatform();
        }
    }
    private void RespawnPlatform()
    {
        transform.position = startPosition;
        timer = 0;
        acceleration = 0;
        detectPlayer = false;
    }
    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.transform.tag == "Player")
        {
            collision.transform.SetParent(transform);
            detectPlayer = true;
        }
    }
    private void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player")
        {
            collision.transform.SetParent(null);
        }
    }
}
```

**Cómo funciona:**
- `OnCollisionEnter2D` con el Player lo hace **hijo de la plataforma** (`SetParent(transform)`) para que se mueva con ella, y activa `detectPlayer`. Al salir, `OnCollisionExit2D` lo desemparenta.
- Con `detectPlayer` activo, `PlatformBehaviour()` avanza un `timer` con tres fases:
  1. `timer < timeOffset` (0,3 s): **oscila** en horizontal, `startPosition + Vector3.right * (amplitude * Mathf.Sin(Time.time * frequency))`, es decir, `x = A·sin(ωt)`.
  2. Hasta `respawnTime` (4 s): **cae con movimiento acelerado**; `acceleration` crece cada frame y se usa como velocidad hacia abajo.
  3. Después: `RespawnPlatform()` la devuelve a `startPosition` y **resetea todas las variables acumuladas** (`timer`, `acceleration`, `detectPlayer`).
- Se mueve por `transform.position` con Rigidbody2D Kinematic. El comentario inicial del script (repetido en las otras plataformas) recuerda que se puede usar `FixedUpdate`/`Time.fixedDeltaTime`.

#### `SinkingPlatform.cs`
Plataforma que se hunde mientras el Player está encima y vuelve despacio a su sitio cuando se baja.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SinkingPlatform : MonoBehaviour
{
    //Usa FixedUpdate y Time.fixedDeltaTime si lo crees conveniente,
    //las físicas funcionan mejor con "fixed" pero es más costoso.
    //Recuerda que transform.position y rigidbody.transform.position es lo mismo,
    //pero el Rigidbody se calcula antes por pertenecer a las físicas.

    private Vector3 startPosition;

    [Header("Speed")]
    public float sinkSpeed;
    public float returnSpeed;
    private float acceleration;

    private bool detectPlayer;

    private void Start()
    {
        startPosition = transform.position;
    }
    private void Update()
    {
        PlatformBehaviour();
    }
    private void PlatformBehaviour()
    {
        float dist = Vector3.Distance(transform.position, startPosition);

        if (detectPlayer)//Cae - Movimiento acelerado
        {
            acceleration += sinkSpeed * Time.deltaTime;
            transform.position += Vector3.down * acceleration * Time.deltaTime;
        }
        else if(!detectPlayer && dist > 0.01)//Vuelve a la posición
        {
            transform.position = Vector3.MoveTowards(transform.position, startPosition, returnSpeed * Time.deltaTime);
        }
    }
    private void OnCollisionStay2D(Collision2D collision)
    {
        if (collision.transform.tag == "Player")
        {
            detectPlayer = true;
            collision.transform.SetParent(transform);
        }
    }
    private void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player")
        {
            collision.transform.SetParent(null);
            detectPlayer = false;
            acceleration = 0;//Resetear acceleración para que no se acumule
        }
    }
}
```

**Cómo funciona:** usa `OnCollisionStay2D`, así que mientras el Player está encima `detectPlayer` sigue a `true` y la plataforma baja acelerando. Al bajarse (`OnCollisionExit2D`) se desemparenta al Player, se pone `detectPlayer = false` y se resetea `acceleration`. Entonces, mientras esté a más de 0,01 de `startPosition`, sube con `Vector3.MoveTowards` a velocidad constante `returnSpeed`.

#### `PlatformSystem.cs`
Plataforma que va y viene entre dos puntos, con una pausa en cada extremo.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlatformSystem : MonoBehaviour
{
    //Usa FixedUpdate y Time.fixedDeltaTime si lo crees conveniente,
    //las físicas funcionan mejor con "fixed" pero es más costoso.
    //Recuerda que transform.position y rigidbody.transform.position es lo mismo,
    //pero el Rigidbody se calcula antes por pertenecer a las físicas.

    [Header("Position")]//Sirve para ordenar el inspector
    public Transform platform;
    public Transform pointA, pointB;
    private Vector3 target;

    [Header("Speed")]
    public float speed;

    [Header("Time")]
    public float restTime;
    private float timer;

    private bool movePlatform;

    private void Start()
    {
        //"Si no le hemos asignado nada en el inspector al punto A ---> que sea la posición inicial"
        if (pointA == null)
        {
            pointA.position = platform.position;
        }
        //Importante seleccionar un target al iniciar el juego
        target = pointA.position;
    }
    private void FixedUpdate()
    {
        if(movePlatform) PlatformBehaviour();
        if (!movePlatform) RestTime();
    }
    private void PlatformBehaviour()
    {
        float distance = Vector3.Distance(platform.position, target);

        //Seleccionamos el target
        if(target == pointA.position && distance < 0.01)
        {
            target = pointB.position;
            movePlatform = false;
        }
        else if(target == pointB.position && distance < 0.01)
        {
            target = pointA.position;
            movePlatform = false;
        }

        //Aplicamos el movimiento según el target
        platform.position = Vector3.MoveTowards(platform.position, target, speed * Time.fixedDeltaTime);
    }
    private void RestTime()
    {
        timer += Time.deltaTime;
        if(timer > restTime)
        {
            movePlatform = true;
            timer = 0;
        }
    }
    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player")
        {
            collision.transform.SetParent(platform);
        }
    }
    private void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.tag == "Player")
        {
            collision.transform.SetParent(null);
        }
    }
}
```

**Cómo funciona:**
- El script está en el padre del prefab; `platform`, `pointA` y `pointB` son hijos. Como los puntos son objetos de la escena, su posición se ve y se edita en el editor.
- Dos estados con `movePlatform`: si es `false`, `RestTime()` cuenta hasta `restTime` (1 s) y lo activa; si es `true`, `PlatformBehaviour()` mueve la plataforma con `Vector3.MoveTowards` hacia `target`. Al llegar (distancia < 0,01) cambia el `target` al otro punto y vuelve a la pausa.
- Va en `FixedUpdate` con `Time.fixedDeltaTime` (aunque `RestTime()` usa `Time.deltaTime`, que dentro de `FixedUpdate` devuelve el mismo valor).
- Igual que las demás plataformas, emparenta al Player con `platform` mientras está encima.

> [!NOTE] Ampliación
> La comprobación de `Start` no funciona como dice el comentario: si `pointA` es `null`, `pointA.position` lanza una `NullReferenceException`. Para usar la posición inicial habría que crear un punto o guardar `platform.position` directamente en `target`.

#### `SpikeSystem.cs`
Pincho que cae cuando el Player entra en una zona de detección y reaparece al cabo de un tiempo.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SpikeSystem : MonoBehaviour
{   
    [Header("Transform")]//Sirve para ordenar el inspector
    public Transform spike;
    private Vector3 startPosition;

    [Header("Speed")]
    public float speed;
    private float acceleration;

    [Header("Time")]
    public float respawnTime;
    private float timer;

    private bool detectPlayer;

    private void Start()
    {
        startPosition = spike.position;
    }
    private void Update()
    {
        if (detectPlayer) SpikeBehaviour();
    }
    private void SpikeBehaviour()
    {
        timer += Time.deltaTime;

        //Cae - Movimiento acelerado.
        if (timer < respawnTime)
        {
            acceleration += speed * Time.deltaTime;
            spike.position -= Vector3.up * acceleration * Time.deltaTime;
        }
        //Respawn - Importante resetear todas las variables que se acumulan.
        else if (timer > respawnTime)
        {
            RespawnSpike();
        }
    }
    private void RespawnSpike()
    {
        spike.position = startPosition;
        timer = 0;
        acceleration = 0;
        detectPlayer = false;
    }
    //Collision
    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.transform.tag == "Player")
        {
            Debug.Log("Damage");
        }
    }
    //Trigger
    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.tag == "Player")
        {
            detectPlayer = true;
        }
    }
}
```

**Cómo funciona:** el hijo `Trigger` (Is Trigger) es la zona de detección; como el Rigidbody2D Kinematic está en el padre, los eventos de los colliders hijos llegan al script del padre. `OnTriggerEnter2D` activa `detectPlayer` y, durante `respawnTime` (1 s), el `spike` cae acelerando (`speed = 40`). Después `RespawnSpike()` lo devuelve arriba y resetea las variables. Si el collider sólido del pincho choca con el Player, `OnCollisionEnter2D` escribe `"Damage"` en la consola.

#### `SmashingStone.cs`
Pilar que baja de golpe hasta un punto, espera, sube despacio, espera y repite.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SmashingStone : MonoBehaviour
{
    [Header("Transforms")]//Sirve para ordenar el inspector
    public Transform stone;
    public Transform smashPoint;
    private Vector3 startPosition;
    private Vector3 target;

    [Header("Speed")]
    public float speed;
    public float returnSpeed;
    private float actualSpeed; //Creada para usar tres velocidades en una misma variable

    [Header("Time")]
    public float restTime;
    private float timer;

    private bool smashingState;

    private void Start()
    {
        startPosition = stone.position;
        target = startPosition;
    }
    private void Update()
    {
        SetBehaviour();
        StoneBehaviour();
    }
    private void StoneBehaviour()
    {
        timer += Time.deltaTime;

        //1º - Asignamos velocidad segun el estado
        if (smashingState && timer > restTime) actualSpeed += speed * Time.deltaTime;
        else if (!smashingState && timer > restTime) actualSpeed = returnSpeed;
        else actualSpeed = 0;

        //2º - Aplicamos esa velocidad
        stone.position = Vector3.MoveTowards(stone.position, target, actualSpeed * Time.deltaTime);
    }

    //Reseteamos el tiempo, cambiamos la booleana y el target
    private void SetBehaviour()
    {
        float dist = Vector3.Distance(stone.position, target);

        if (target == smashPoint.position && dist < 0.01)
        {
            target = startPosition;
            timer = 0;
            smashingState = false;
        }
        else if(target == startPosition && dist < 0.01)
        {
            target = smashPoint.position;
            timer = 0;
            smashingState = true;
        }
    }
    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.transform.tag == "Player")
        {
            Debug.Log("Damage");
        }
    }
}
```

**Cómo funciona:** es una pequeña máquina de estados con `smashingState` y `target`. `SetBehaviour()` cambia de estado al llegar al destino: en `smashPoint` pasa a volver (`target = startPosition`) y en el inicio pasa a golpear; en ambos casos pone `timer = 0`. `StoneBehaviour()` usa una sola variable, `actualSpeed`, para tres velocidades: 0 mientras `timer < restTime` (pausa de 2 s), acelerando con `speed` al golpear y constante `returnSpeed` al subir. El trigger del `Pillar` detecta al Player (solo hace `Debug.Log`).

```mermaid
stateDiagram-v2
    [*] --> Espera
    Espera --> Golpe: timer > restTime y smashingState
    Golpe --> Espera: llega a smashPoint (target = startPosition)
    Espera --> Subida: timer > restTime y !smashingState
    Subida --> Espera: llega a startPosition (target = smashPoint)
```

#### `LavaBall.cs`
Bola de lava que salta periódicamente desde su posición, con gravedad simulada a mano.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LavaBall : MonoBehaviour
{
    private Vector3 startPosition;

    [Header("Gravity")]//Sirve para ordenar el inspector
    public float gravity;
    private float ySpeed;

    [Header("Jump Speed")]
    public float jumpForce;
    private bool isJumping;

    [Header("Time")]
    public float jumpTime;
    private float timer;

    private void Start()
    {
        startPosition = transform.position;
        isJumping = true;
    }
    private void Update()
    {
        SetState();
        SetBehaviour();
    }
    private void SetState()
    {
        //Está en posición inicial (o por debajo)
        //Velocidad en 0, posición en start, aplicar tiempo y variable en true (preparada para saltar)
        if (transform.position.y <= startPosition.y) //InPlace
        {
            ySpeed = 0;
            transform.position = startPosition;

            timer += Time.deltaTime;
            isJumping = true;
        }
        else if(transform.position.y > startPosition.y)//Se le aplica la gravedad y se resetea el timer hasta que vuelve al principio
        { 
            ySpeed += gravity * Time.deltaTime;
            timer = 0;
        }
    }
    private void SetBehaviour()
    {
        //Supera el tiempo de espera --> salta
        if (isJumping && timer > jumpTime)
        {
            ySpeed = jumpForce;
            isJumping = false;
        }

        //Aplicamos el movimiento ---> cada condición aplica una ySpeed diferente
        transform.position += Vector3.up * ySpeed * Time.deltaTime;
    }
    private void OnTriggerEnter2D(Collider2D collision)
    {
        if (collision.transform.tag == "Player")
        {
            Debug.Log("Damage");
        }
    }
}
```

**Cómo funciona:** no tiene Rigidbody2D: simula la física con `ySpeed`. `SetState()` mira la altura: si está en la posición inicial o por debajo, la fija ahí con velocidad 0, suma `timer` y queda lista para saltar; si está por encima, le aplica `gravity` (-10) a `ySpeed` y resetea el `timer`. `SetBehaviour()` lanza el salto (`ySpeed = jumpForce`) cuando ha esperado `jumpTime` (1 s) y aplica `transform.position += Vector3.up * ySpeed * Time.deltaTime`. El TrailRenderer deja la estela de fuego.

### Cómo funciona
- **Awake:** PlayerMovmement cachea su Rigidbody2D.
- **Start:** cada plataforma y trampa guarda su posición inicial (`startPosition`); Player cachea su sprite y color.
- **FixedUpdate:** movimiento del Player, seguimiento de la cámara y PlatformSystem.
- **Update:** entrada y salto del Player; FallingPlatform, SinkingPlatform, SpikeSystem, SmashingStone y LavaBall.
- **Colisiones:** las plataformas emparentan al Player al pisarlas (`SetParent`) y lo sueltan al salir; los triggers activan los pinchos y recogen monedas.

Patrón común a todas las trampas y plataformas: **guardar la posición inicial → activarse por colisión o trigger → movimiento con `timer`/`acceleration` → volver a la posición y resetear las variables acumuladas**. Así cada pieza es reutilizable y se puede colocar en el nivel tantas veces como haga falta.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Nivel | Entorno en el que el jugador progresa usando mecánicas, habilidad y experiencia para superar obstáculos. |
| Winnie | Elemento que llama la atención del jugador y lo guía al siguiente punto (los puestos de perritos de Disneyland). |
| Curva de dificultad | Progresión que enseña, practica y combina habilidades sin frustrar ni aburrir. |
| Estímulos | Luces, colores, sonidos, partículas y coleccionables que guían al jugador. |
| Mapa del mundo | Mapa general que conecta todos los niveles. |
| Métricas | Medidas del personaje y del mundo (cuánto salta, cuánto corre) definidas antes de diseñar. |
| Leyenda | Clave visual con todos los elementos del nivel dibujado. |
| Verbo de acción primaria | Acción del jugador que define el nivel (saltar, conducir, disparar…). |
| `SetParent` en plataformas | Hacer al Player hijo de la plataforma para que se mueva con ella. |
| Respawn | Devolver la pieza a `startPosition` y resetear `timer` y `acceleration`. |

## Errores comunes
- Niveles en línea recta o con mucho espacio vacío: en 2D debe pasar algo cada 6-10 unidades.
- Mostrar zonas a las que el jugador no puede llegar.
- Diseñar sin métricas: el nivel no encaja con lo que el personaje puede saltar.
- En los scripts, no resetear las variables que se acumulan (`timer`, `acceleration`) al reaparecer o al bajar de la plataforma (lo recuerdan los comentarios de `FallingPlatform`, `SpikeSystem` y `SinkingPlatform`).

## Ejercicios
- Diseñar el nivel de un videojuego 2D: diseño general (línea con inicio, fin, puntos importantes y curva de dificultad) y diseño específico en cuadrícula, a escala, con leyenda; después construirlo en Unity con Tilemap o SpriteShape (terreno, luego elementos, luego decoración). En 2023-24 y 2024-25, solo el diseño específico.
