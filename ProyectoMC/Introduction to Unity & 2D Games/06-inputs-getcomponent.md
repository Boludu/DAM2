# 06 · Programación II: Inputs y GetComponent

> **Fuentes:** presentaciones `U02_Introducción a la programación/2022-23_Unidad 2 - Programación III_ Inputs.pptx`, `2022-23_Unidad 2 - Programación IV_ GetComponent.pptx` (y sus equivalentes de 2023-24, 2024-25 y 2025-26) · proyectos `U02_Introducción a la programación/2022-23_U2_IntroProgramacion` (Unity 2021.3.2f1), `U03_Programación/2023-24_U3_IntroProgramacion` (Unity 2022.3.10f1), `U02_Introducción a la programación/2024-25_U2_IntroProgramacion` (Unity 2022.3.47f1) · Input Manager clásico
> **Versiones:** base teoría 2022-23 (presentaciones más completas: posición del ratón, qué son los componentes, ventajas/desventajas de cada método, ejercicios) · base código Inputs 2023-24 (`InputsTest`, el script más completo: `KeyCode` configurable, ejes dibujados con `Debug.DrawLine`) · añadido de 2022-23: `InputTesting` (ratón y `Mathf.Clamp`), `Rocket`, `LaserSystem`, `LampSettings`, `CopDebugger`/`DriverData` · 2023-24: `Player`/`Enemy` (GetComponent entre dos scripts) · 2024-25: `InputsTesting` (`mouseScrollDelta`), `SuperMarioWorld` (ejes propios `Spin` y `Sprint`), `ComponentsTesting` · 2023-24 y 2024-25: presentaciones idénticas entre sí · 2025-26: presentaciones resumidas (sin proyecto)
> **Anterior:** [05 · Programación I: variables, operaciones, condicionales y funciones](05-programacion-basica.md) · **Siguiente:** [07 · Elementos de un videojuego: player, cámara, iluminación y entorno](07-elementos-videojuego.md)

## Objetivos
- Entender qué es un input y qué tipos de dispositivos de entrada existen.
- Leer teclas, botones del Input Manager y botones del ratón con sus variantes `Down` / mantenido / `Up`.
- Leer ejes con `Input.GetAxis` y `Input.GetAxisRaw` y conocer la diferencia.
- Configurar ejes y botones en el Input Manager.
- Leer la posición del ratón y convertirla a un punto de la escena.
- Acceder a componentes y scripts de otros objetos: Inspector, `GetComponent`, `GetComponentInChildren`, `GetComponentInParent` y `FindObjectOfType`.

## Teoría

### ¿Qué son los inputs?
Los inputs son los **dispositivos de entrada**: permiten interactuar con un ordenador o consola y generan una conexión física entre el espacio virtual y el usuario. Esa conexión debe aprovecharse en el gameplay: más control y familiarización implican mayor inmersión.

![Bucle jugador-ordenador: sentidos, cerebro, músculos → controlador, procesador, pantalla](img/06/bucle-jugador-ordenador.jpg)

El diagrama (curso 2022-23) muestra el bucle de interacción: el jugador percibe (vista, oído, tacto, propiocepción), decide y actúa con manos, brazos o pies; el ordenador recibe esa acción por el controlador (joystick, Wiimote, ratón, alfombra DDR), la procesa y responde con la pantalla, los altavoces, la vibración o la resistencia del joystick.

**Tipos de inputs:** botones, botones analógicos, pads direccionales, joysticks, ratón, pantalla táctil, orientación del móvil, orientación de gafas de realidad virtual y sensores de movimiento o posición.

### Inputs en Unity
Unity detecta una enorme variedad de entradas y ofrece dos sistemas:

| Sistema | Descripción |
| --- | --- |
| `Input` | Input convencional (Input Manager). Es el que usa el curso. |
| Input System | El sistema más nuevo, algo más complejo. |

El valor que se obtiene depende del tipo de entrada:
- **Botones** → `bool` (`true` o `false`).
- **Ejes** → `float` (números decimales).

### Botones: GetKey, GetButton y GetMouseButton
Las tres familias de funciones devuelven un `bool` y tienen tres variantes con el mismo significado:

| Variante | Cuándo es `true` |
| --- | --- |
| `...Down()` | Solo el **primer frame** en que se pulsa, justo al pulsar. |
| `...()` | **Todo el tiempo** que se mantiene pulsado. |
| `...Up()` | Solo el **último frame**, al soltar. |

Diferencias en lo que se pone entre paréntesis:

| Función | Parámetro | Ejemplo de la presentación |
| --- | --- | --- |
| `Input.GetKey` | Un `KeyCode` (la tecla). `KeyCode` es un tipo de variable: se puede declarar como variable o escribir directamente. | `bool myNewInput = Input.GetKey(KeyCode.K);` |
| `Input.GetButton` | El **nombre** de un input definido en el Input Manager, como `string` entre comillas. Debe escribirse exactamente igual que en el Input Manager. | `bool myNewInput = Input.GetButton("Jump");` |
| `Input.GetMouseButton` | Un número: `0` izquierdo, `1` derecho, `2` medio. | `bool myNewInput = Input.GetMouseButton(0);` |

Según los comentarios de `InputsTest` (2023-24), `GetKey` usa cualquier tecla que detecte el ordenador, mientras que `GetButton` permite asignar a una misma acción varios inputs a la vez (mando de XBOX, de PS, genérico, teclado, guitarra de Guitar Hero...).

### Ejes: GetAxis y GetAxisRaw
Ambos están asociados a los ejes de dirección (WASD y cursores en teclado, joysticks en mando) y devuelven un `float` para cada eje: horizontal (X) y vertical (Y). Si no se toca el input, el valor es `0`.

| | `Input.GetAxis("AxisName")` | `Input.GetAxisRaw("AxisName")` |
| --- | --- | --- |
| Valores | Todos los valores entre -1 y 1 | Solo -1, 0 y 1 |
| Suavizado | Sí: movimiento más preciso | No: movimiento más arcade |
| Uso | Joysticks y botones analógicos (distintos niveles de presión) | Lee el input como digital (pulsado / no pulsado) |

```csharp
float myNewAxisInput = Input.GetAxis("AxisName");
float myNewAxisRawInput = Input.GetAxisRaw("AxisName");
```

### Input Manager
Ahí se crean y configuran todos los inputs que detecta Unity: **Edit > Project Settings > Input Manager**.

![Eje Horizontal en el Input Manager](img/06/input-manager-horizontal.jpg)

En la captura, el eje **Horizontal** usa `left`/`right` como botones negativo/positivo y `a`/`d` como alternativos, con Gravity 3, Dead 0.001, Sensitivity 3, Snap activado, Type *Key or Mouse Button* y Axis *X axis*.

| Campo | Significado |
| --- | --- |
| Name | Nombre que se usa en los scripts. |
| Negative Button / Positive Button | Botones asociados a los valores negativo y positivo. |
| Alt Negative Button / Alt Positive Button | Botones alternativos para esos valores. |
| Gravity | Velocidad a la que vuelve a su estado neutral. |
| Dead | Cantidad de movimiento que hay que aplicar para que funcione. |
| Sensitivity | Velocidad a la que llega a su extremo (máximo). |
| Type | Si es un botón, movimiento del ratón o joystick. |
| Axis | El eje correspondiente. |
| JoyNum | Número del joystick conectado. |

### Posición del ratón (curso 2022-23)
`Input.mousePosition` da la posición del cursor en la ventana de juego, en píxeles: ancho → X, alto → Y. No es precisa y hay que ajustarla (por ejemplo con `Mathf.Clamp` a la resolución, ver `InputTesting`).

```csharp
Vector2 mousePos = Input.mousePosition;
```

Para interactuar con la escena hay que hacer más operaciones (nivel avanzado):
- **ScreenToWorldPoint**: transfiere la posición del cursor a un punto de la escena. Depende de la cámara (frustum). Se usa en `LaserSystem`.
- **Raycast**: forma parte de las físicas de Unity; lanza un rayo que permite detectar objetos.

### ¿Qué son los componentes? (curso 2022-23)
- Se conocen como componentes o clases. Pueden crearlos uno mismo (scripts) o venir de Unity.
- Contienen parámetros (variables) y funciones, y su contenido se puede leer y modificar desde el Inspector y desde código.
- Ejecutan un tipo específico de comportamiento; **deberían ejecutar solo uno**.
- Siempre se añaden en la ventana Inspector: así se incorporan a la escena.

Existe una cantidad enorme de componentes (la presentación muestra capturas de Transform, Light, Camera, colliders, etc.).

### Acceso a componentes y scripts
Acceder a un componente o clase significa obtener el comportamiento (propiedades y funciones) de otro objeto para actuar en consecuencia. Se guarda una **referencia** del componente en una variable y, una vez creada, se tiene acceso a:
- sus variables,
- sus funciones,
- las referencias que tiene ese componente,
- el `Transform` y el `GameObject` del objeto al que está conectado.

Utilidades, con los ejemplos del curso:

| Utilidad | Ejemplos |
| --- | --- |
| Modificar un comportamiento | Cambiar la intensidad o el color de una luz. Cambiar la velocidad de un enemigo aturdido. |
| Ejecutar una función del componente | `AddForce()` del Rigidbody. Un policía pide la documentación a un conductor (`CopDebugger` → `DriverData.EntregarDatos()`). |
| Obtener un valor como condición o referencia | La posición del player para que el enemigo lo persiga. "Si la intensidad de la luz ambiental es menor a 1, las farolas se encienden". |

### Formas de obtener la referencia
Salvo el Inspector, todos los métodos **buscan** en un lugar concreto, de arriba hacia abajo, y se quedan con el primero que encuentran.

| Método | Dónde busca | Ventajas | Desventajas |
| --- | --- | --- | --- |
| Desde el Inspector | Se asigna a mano: variable pública + arrastrar el objeto con ese componente | Más sencillo y fácil de entender | Manual; no recomendable si hay muchos elementos |
| `GetComponent<T>()` | En el propio objeto que tiene el script | Automático | Algo más complejo; solo busca en el propio objeto |
| `GetComponentInChildren<T>()` | En los hijos del objeto | Automático, busca en los hijos | Elige el primero que encuentra |
| `GetComponentInParent<T>()` | En el padre del objeto | Automático, busca en el padre | Elige el primero que encuentra |
| `FindObjectOfType<T>()` | En toda la escena, recorriendo la jerarquía de arriba hacia abajo | Automático, busca en la escena | Elige el primero que encuentra |

Las diapositivas lo ilustran con la lámpara de `LampSettings` (jerarquía `Lamp` → hijo `Point Light`): en el Inspector se arrastra `Point Light (Light)` al campo **Lamp Light**; con `GetComponentInChildren<Light>()` el script en `Lamp` encuentra la luz del hijo; con `GetComponentInParent<Light>()` la búsqueda va hacia el padre; y con `FindObjectOfType<Light>()` la captura marca la **Directional Light**, que es la primera luz de la jerarquía de la escena, no la de la lámpara.

> [!NOTE]
> Las presentaciones de 2023-24, 2024-25 y 2025-26 intercambian por error las descripciones: dicen que `GetComponentInChildren` "busca en el padre" y `GetComponentInParent` "busca en los hijos". Aquí se sigue la versión de 2022-23 y los comentarios de `ComponentsTesting`, que son los correctos. Esas mismas presentaciones dicen que `FindObjectOfType` "elige el último componente añadido (a la escena)", mientras que 2022-23 y `ComponentsTesting` dicen "el primero que encuentre". Por eso el comentario del script aconseja usarlo solo cuando el componente es único en la escena.

Según `ComponentsTesting` (2024-25), estos métodos se suelen llamar en `Awake()` o `Start()` y en las colisiones.

## Ejemplo práctico: pruebas de inputs y acceso a componentes

Los proyectos se comparten con el tema [05](05-programacion-basica.md). Aquí solo se documentan los scripts de Inputs y GetComponent.

### Objetos de la escena
- **U3_Inputs** (2023-24, escena `U3_IntroProgramación`, inactivo): `InputsTest` (key = 32, es decir `KeyCode.Space`).
- **Inputs** (2024-25, escena `IntroProgramación`, inactivo): `InputsTesting`.
- **Ejemplo - SuperMarioWorld** (2024-25, escena `IntroProgramación`): `SuperMarioWorld` (todos los valores a 0, `isGrounded` activado).
- **Lamp** (2022-23, escena `Scene I - CharactersData`): `LampSettings` (lampLight → Point Light); hijo **Point Light** con Light.
- **Components Testing** (2024-25, escena `LightController`, inactivo): `ComponentsTesting`; hijo **Point Light** con Light.
- **Player** / **Enemy** (2023-24, escena `U3_IntroProgramación`): solo geometría (cápsulas). Los scripts `Player` y `Enemy` no están añadidos en ninguna escena; el objeto `U3_GetComponent` está vacío.
- **Cop** / **Car** (2022-23, escena `Scene IV - Cop`): solo modelos; `CopDebugger` y `DriverData` no están añadidos.
- **Player - Rocket** (2022-23, escena `Scene VII - Rocket`) y **Tank_Green** (escena `Scene VIII - Axis`): modelos para los ejercicios del cohete y del tanque. `Rocket` no está añadido al prefab y el proyecto no tiene script del tanque.
- **LaserSystem** (2022-23): solo aparece en la captura de la presentación (objeto `LaserSystem` → `Laser Object` → `Cube`); en el proyecto no está en ninguna escena.

En 2024-25 el Input Manager tiene dos entradas propias: **Spin** (left ctrl, alternativo z) y **Sprint** (left shift, alternativo x).

### Scripts

#### `InputsTest.cs` (2023-24)
Prueba todas las funciones de input del tema, cada una en su propia función. Desde `Update` se llaman solo las que se quieren probar (el resto se dejan comentadas).

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class InputsTest : MonoBehaviour
{
    public KeyCode key;

    public bool keyON;

    private void Update()
    {
        //Debug.Log("GetKeyDown" + Input.GetKeyDown(key));
        //Debug.Log("GetKey" + Input.GetKey(key));
        //Debug.Log("GetKeyUp" + Input.GetKeyUp(key));

        //UsingGetKey();
        //UsingGetButton();
        UsingAxis();
        UsingAxisRaw();
    }

    //GetKey, GetButton y GetButtonMouse funcionan como "bool"
    private void UsingGetKey()
    {
        //Gey key necesita recibir la entrada especificada. Utiliza todas las que pueda detectar el ordenador
        
        //Activado el primer frame que se pulsa la tecla
        if (Input.GetKeyDown(key))
        {
            Debug.Log("GetKeyDown");
        }

        //Activado todo el tiempo que se pulse la tecla
        if (Input.GetKey(key))
        {
            Debug.Log("GetKey");
        }

        //Activado cuando se suelta la tecla durante el último frame
        if (Input.GetKeyUp(key))
        {
            Debug.Log("GetKeyUp");
        }
    }

    private void UsingGetButton()
    {
        //Gey Button utiliza los inputs definidos en Unity
        //El "string" debe corresponder con alguno de los inputs en Edit > Project Settings > Input Manager
        //Al contrario que GetKey, GetButton permite asignar varios inputs diferentes a la vez para cada acción (mando XBOX, mando PS, mando genérico, teclado, guitarra GH...)
        //¿Cómo sé qué input asignar? -> buscar cómo lee el PC cada mando

        //Activado el primer frame que se pulsa el botón
        if (Input.GetButtonDown("Jump"))
        {
            Debug.Log("GetButtonDown");
        }

        //Activado todo el tiempo que se pulse el botón
        if (Input.GetButton("Jump"))
        {
            Debug.Log("GetButton");
        }

        //Activado cuando se suelta el botón durante el último frame
        if (Input.GetButtonUp("Jump"))
        {
            Debug.Log("GetButtonUp");
        }
    }

    private void UsingGetMouseButton()
    {

        //Activado el primer frame que se pulsa el botón
        if (Input.GetMouseButtonDown(0))
        {
            Debug.Log("GetMouseButtonDown");
        }

        //Activado todo el tiempo que se pulse el botón
        if (Input.GetMouseButton(0))
        {
            Debug.Log("GetMouseButton");
        }

        //Activado cuando se suelta el botón durante el último frame
        if (Input.GetMouseButtonUp(0))
        {
            Debug.Log("GetMouseButtonUp");
        }
    }

    //GetAxis y GetAxisRaw funcionan como "float"

    //GetAxis permite obtener valores intermedios entre -1 y 1
    //Útil para inputs analógicos --> diferentes niveles de presión
    private void UsingAxis()
    {
        float xAxisInput = Input.GetAxis("Horizontal");
        float zAxisInput = Input.GetAxis("Vertical");

        Vector3 axisInput = new Vector3(xAxisInput, 0, zAxisInput);
        axisInput.Normalize();

        //Debug.Log(axisInput);
        Debug.DrawLine(Vector3.zero, axisInput, Color.red);
    }

    //GetAxisRaw solo obtiene los valores -1, 0 y 1
    //Lee el input como si fuera digital, sin valores intermedios (pulsado/no pulsado)
    private void UsingAxisRaw()
    {
        float xAxisRawInput = Input.GetAxisRaw("Horizontal");
        float zAxisRawInput = Input.GetAxisRaw("Vertical");

        Vector3 axisRawInput = new Vector3(xAxisRawInput, 0, zAxisRawInput);
        axisRawInput.Normalize();

        //Debug.Log(axisInput);
        Debug.DrawLine(Vector3.zero, axisRawInput, Color.blue);
    }

}
```

**Cómo funciona:**
- `public KeyCode key` aparece en el Inspector como un desplegable de teclas. En la escena vale `Space`. Así `UsingGetKey()` funciona con cualquier tecla sin tocar el código. `keyON` está declarado pero no se usa.
- `UsingGetKey`, `UsingGetButton` y `UsingGetMouseButton` usan tres `if` independientes, uno por variante. Si se mantiene la tecla, la consola muestra `GetKeyDown` y `GetKey` el primer frame, después solo `GetKey` en cada frame, y `GetKeyUp` al soltar.
- `UsingAxis` y `UsingAxisRaw` construyen un `Vector3` con X = Horizontal y Z = Vertical (el plano del suelo), lo normalizan para que las diagonales no midan más de 1 y lo dibujan en la vista Scene con `Debug.DrawLine` desde el origen. La línea roja (`GetAxis`) crece y decrece de forma gradual. La azul (`GetAxisRaw`) salta directamente a la dirección final. Así se ve la diferencia de suavizado.

#### `InputTesting.cs` (2022-23): ratón y posición del cursor
Es la solución a los ejercicios de nivel I y del `Mathf.Clamp`. El fragmento `InputMousePosition()` es el mismo que aparece en la diapositiva del ejercicio.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class InputTesting : MonoBehaviour
{
    public bool initiateButton;
    public bool holdButton;
    public bool releaseButton;

    private void Update()
    {
        GetMouseButtonInput();
        InputMousePosition();
    }


    //Get Key
    private void GetKeyInput()
    {
        Debug.Log("Pulso la tecla" + Input.GetKeyDown(KeyCode.B));
        Debug.Log("Mantengo la tecla" + Input.GetKey(KeyCode.B));
        Debug.Log("Suelto la tecla" + Input.GetKeyUp(KeyCode.B));
    }
    // Button
    private void GetButtonInput()
    {
        initiateButton = Input.GetButtonDown("Jump");
        holdButton = Input.GetButton("Jump");
        releaseButton = Input.GetButtonUp("Jump");
        
        Debug.Log("Pulso la tecla" + initiateButton);
        Debug.Log("Mantengo la tecla" + holdButton);
        Debug.Log("Suelto la tecla" + releaseButton);
    }

    private void GetMouseButtonInput()
    {
        //Diferencia entre usar solo if y else if - Con else if no se podrá pulsar dos botones a la vez
        //También se aplica el Up y el Down
        if (Input.GetMouseButton(0))
        {
            Debug.Log("Left click.");
        }
        if (Input.GetMouseButton(1))
        {
            Debug.Log("Right click.");
        }
        if (Input.GetMouseButton(2))
        {
            Debug.Log("Middle click.");
        }
    }

    //Mouse Position
    private void InputMousePosition()
    {
        Vector3 mousePosition = Input.mousePosition;

        //Ajustar mousePosition
        mousePosition.x = Mathf.Clamp(mousePosition.x, 0, Screen.width);
        mousePosition.y = Mathf.Clamp(mousePosition.y, 0, Screen.height);

        //Debug de mousePosition habiendo aplicado las modificaciones
        Debug.Log(mousePosition);
    }


}
```

**Cómo funciona:**
- `GetKeyInput` concatena el `bool` de cada variante en el mensaje. `GetButtonInput` guarda las tres variantes en variables públicas, así que también se ven cambiar en el Inspector.
- `GetMouseButtonInput` responde a la pregunta del ejercicio: con tres `if` separados se pueden detectar dos botones a la vez. Con `else if` solo se cumpliría el primero.
- `InputMousePosition` limita X a `[0, Screen.width]` e Y a `[0, Screen.height]` con `Mathf.Clamp`. Fuera de la ventana el cursor puede dar valores negativos o mayores que la resolución, y así la posición se ajusta a la pantalla.

#### `InputsTesting.cs` (2024-25)
Es la misma prueba que `InputsTest`, pero cada función guarda el resultado en una variable privada y lo muestra con `Debug.Log`. Añade `Input.mouseScrollDelta`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class InputsTesting : MonoBehaviour
{
    private bool keyInput;
    
    private bool buttonInput;

    private bool mouseInput;

    private float xAxisInput;
    private float yAxisInput;


    private void Update()
    {
        //GetKeyFunction();
        //GetButtonFunction();
        //GetMouseButtonFunction();
        GetAxisFunction();
    }

    private void GetKeyFunction()
    {
        //GetKey
        //Input --> Accede a la clase para recibir las entradas de diferentes inputs
        //.GetKey --> Usa una función de "Inputs" para detectar teclas específicas
        //(KeyCode.K) --> Permite añadir la tecla en cuestión

        //keyInput = Input.GetKey(KeyCode.K); // GetKey --> Se mantiene activado cuando pulsas y desactivado cuando sueltas
        //keyInput = Input.GetKeyDown(KeyCode.K); // GetKeyDown --> Cuando se pulsa, se activa 1 vez y vuelve a false
        keyInput = Input.GetKeyUp(KeyCode.K); // // GetKeyUp --> Permanece en false, incluso estando pulsado y se activa 1 vez al soltar
        //keyInput --> Recibe la señal de la tecla K

        Debug.Log(keyInput);
    }

    private void GetButtonFunction()
    {
        //GetButton se relaciona con el Input Manager para configurar los botones
        //  - El Input Manager se encuentra en: Edit > Project Settings > Input Manager
        //buttonInput = Input.GetButton("Jump");
        buttonInput = Input.GetButtonDown("Jump");
        //buttonInput = Input.GetButtonUp("Jump");

        Debug.Log(buttonInput);
    }

    private void GetMouseButtonFunction()
    {
        //Sigue siendo un button
        mouseInput = Input.GetMouseButton(0); // 0 --> Izquierdo
        mouseInput = Input.GetMouseButtonDown(0); // 0 --> Izquierdo
        mouseInput = Input.GetMouseButtonUp(0); // 0 --> Izquierdo

        //mouseInput = Input.GetMouseButton(1); //  1 --> derecho 
        //mouseInput = Input.GetMouseButton(2); //  2 --> central

        Debug.Log(mouseInput);
    }

    private void GetAxisFunction()
    {
        //Es necesario acceder al Input Manager para configurar ejes
        //xAxisInput = Input.GetAxis("Horizontal");
        xAxisInput = Input.GetAxisRaw("Horizontal");
        yAxisInput = Input.GetAxisRaw("Vertical");

        Vector2 positionMouse = Input.mousePosition;
        Vector2 scrollMouse = Input.mouseScrollDelta;

        Debug.Log(xAxisInput);
        Debug.Log(positionMouse);
        Debug.Log(scrollMouse);
    }
}
```

**Cómo funciona:**
- Las líneas comentadas de `GetKeyFunction` resumen el comportamiento de cada variante. Mantener la tecla K con `GetKeyUp` da `false` todo el rato, y da `true` un solo frame al soltar.
- En `GetMouseButtonFunction` las tres asignaciones se pisan: solo queda el valor de la última (`GetMouseButtonUp`). Para probar cada variante hay que dejar una sola activa.
- `GetAxisFunction` muestra el eje horizontal crudo, la posición del ratón en píxeles y `Input.mouseScrollDelta`, el giro de la rueda del ratón en ese frame.

#### `SuperMarioWorld.cs` (2024-25): organizar los inputs de un personaje
Es un esqueleto que analiza los controles de Super Mario World. Lee todos los inputs en una función y los usa en otras. Solo escribe mensajes en consola. `Gravity()` y `DetectGround()` están vacías.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class SuperMarioWorld : MonoBehaviour
{
    //[Header("Título")] --> Una forma de poner un título en el inspector.
    //Ayuda a organziar y que sea más cómodo

    //Movement Settings
    [Header("Movement Settings")] 
    public float playerSpeed;
    public float playerSprintSpeed;
    public float playerAcceleration;

    //Jump Settings
    [Header("Jump Settings")]
    public float jumpForce;
    public float gravity;

    //Collision
    [Header("Collision Settings")]
    public bool isGrounded;

    //Inputs Settings
    [Header("Inputs Settings")]
    public float xInputAxis; // Eje X --> Joysticks
    public float yInputAxis; // Eje Y --> Joysticks

    public bool jumpButton;
    public bool longJumpButton;
    public bool spinJumpButton;
    public bool sprintButton;


    private void Update()
    {
        //Ordenar las funciones en un orden de ejecución lógico y útil
        //Inputs
        GetInputs();

        //Físicas
        DetectGround();
        Gravity();

        //Acción/Movimiento/Logica
        PlayerMovement();
        PlayerJump();
    }

    //Comportamientos de Mario
    //Gestionar Inputs
    private void GetInputs()
    {
        jumpButton = Input.GetButtonDown("Jump");
        spinJumpButton = Input.GetButtonDown("Spin"); // Esta referencia se debería crear en InputManager
        longJumpButton = Input.GetButton("Jump");

        //xInputAxis = Input.GetAxis("Horizontal");
        xInputAxis = Input.GetAxisRaw("Horizontal");
        yInputAxis = Input.GetAxisRaw("Vertical");

        sprintButton = Input.GetButton("Sprint"); // Esta referencia se debería crear en InputManager

        //Debug.Log("Input Horizontal " + xInputAxis + "// Input Vertical " + yInputAxis);
        //Debug.Log("Input Salto " + jumpButton + "// Input Spin " + spinJumpButton + "// Input Sprint " + sprintButton);
    }
    //Movimiento Horizontal
    private void PlayerMovement()
    {
        if (xInputAxis != 0)
        {
            Debug.Log("Mario se mueve");
        }
    }

    //Movimiento Vertical
    private void PlayerJump()
    {

        //if (jumpButton == true)
        if (jumpButton && isGrounded)
        {
            Debug.Log("Mario salta");
        }
    }

    private void Gravity()
    {

    }
    //Colisiones - Detectar superfície
    private void DetectGround()
    {

    }
}
```

**Cómo funciona:**
- `[Header("...")]` agrupa los campos en el Inspector con un título.
- `Update` fija un orden lógico: primero se leen los inputs, luego la "física" (suelo y gravedad) y por último las acciones. Así cada acción usa los inputs de ese mismo frame.
- El mismo botón `Jump` da dos acciones según la variante: `GetButtonDown` para el salto (`jumpButton`) y `GetButton` (mantenido) para el salto largo (`longJumpButton`).
- `Spin` y `Sprint` no existen por defecto. Hay que crearlos en el Input Manager (en el proyecto: Spin = left ctrl / z, Sprint = left shift / x).
- `PlayerJump` combina dos `bool` con `&&`: solo salta si se pulsa el botón **y** está en el suelo.

#### `Rocket.cs` (2022-23): ejercicio del cohete
Es la solución del ejercicio de nivel II. Mientras `activateSpeed` está activo el cohete sube; si no, cae hasta `y = 0`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Rocket : MonoBehaviour
{
    public bool activateSpeed;

    public float speedUp, speedDown;
    private float speed;

    void Update()
    {
        if (activateSpeed)
        {
            speed = speedUp;
        }
        else
        {
            if (transform.position.y > 0) speed = speedDown;
            else speed = 0;
        }

        transform.position += Vector3.up * speed * Time.deltaTime;
    }
}
```

**Cómo funciona:** cada frame elige la velocidad actual: `speedUp` (velocidad de escape) con los motores activos y `speedDown` (gravedad, que debe ser negativa para bajar) con los motores apagados. Cuando el cohete llega al suelo la velocidad pasa a 0. Después aplica la fórmula del enunciado, `posición += Vector3.up * velocidad * Time.deltaTime`. En el proyecto `activateSpeed` se activa desde el Inspector. El enunciado pide leerlo con `Input.GetButton("Jump")`, que equivaldría a `activateSpeed = Input.GetButton("Jump");` al principio de `Update`.

#### `LaserSystem.cs` (2022-23): ejercicio avanzado del láser
Apunta un "láser" (un cubo estirado) desde la cámara hacia el cursor.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LaserSystem : MonoBehaviour
{
    public Camera cam;
    public Transform laser; //Cubo estirado

    void Start()
    {
        //Colocar laser en la misma posición que la cámara
        laser.position = cam.transform.position;
    }

    void Update()
    {
        //Guardamos posición del mouse en una variable
        Vector2 mousePos = Input.mousePosition;

        //Obtenemos el cursor en el espacio simulado utilizando ScreenToWorldPoint
        Vector3 point = cam.ScreenToWorldPoint(new Vector3(mousePos.x, mousePos.y, cam.nearClipPlane));

        //Dirección del laser
        Vector3 direction = point - cam.transform.position;
        //Aplicar dirección al laser
        laser.rotation = Quaternion.LookRotation(direction);

    }
}
```

![Escena del láser: LaserSystem > Laser Object > Cube apuntando desde la cámara](img/06/laser-escena.jpg)

**Cómo funciona:**
- En `Start` el pivote del láser se coloca en la cámara.
- En cada `Update`, `ScreenToWorldPoint` convierte la posición del cursor (píxeles) en un punto 3D. La Z del vector es la distancia a la cámara: con `cam.nearClipPlane` el punto queda en el plano cercano del frustum.
- `point - cam.transform.position` da la dirección de la cámara al cursor. `Quaternion.LookRotation(direction)` gira el láser para que su eje Z local apunte en esa dirección.
- En la captura de la presentación, `Laser Object` es el pivote (Position 0, 5.48, -10) y el hijo `Cube` es el cubo estirado a lo largo de Z, así que todo el rayo apunta al cursor.

#### `LampSettings.cs` (2022-23): lámpara de la presentación de GetComponent
Es el script de las capturas de la presentación. El proyecto conserva la última variante, con `FindObjectOfType`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LampSettings : MonoBehaviour
{
    public Light lampLight;

    private void Start()
    {
        lampLight = FindObjectOfType<Light>();
    }
}
```

**Cómo funciona:** en la escena el campo ya tiene asignada la `Point Light` desde el Inspector, pero `Start` lo sobrescribe con la primera `Light` que encuentra en la escena. Las diapositivas muestran que esa luz es la **Directional Light** y no la de la lámpara. Las demás variantes de las diapositivas solo cambian la línea de `Start`: `GetComponent<Light>()`, `GetComponentInChildren<Light>()` y `GetComponentInParent<Light>()`.

#### `ComponentsTesting.cs` (2024-25)
Es la misma prueba que `LampSettings`, con los cuatro métodos comentados en el código. Además usa la referencia obtenida para cambiar el color de la luz.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class ComponentsTesting : MonoBehaviour
{
    public Light lampLight;
    public Color colorLight;

    //Los GetComponent automatizan el hecho de acceder a componentes
    //Se suelen utilizar cuando el componente está en el mismo inspector que el script
    //o en el inspector de alguno de sus hijos o padres (jerarquía del objeto)
    //Este método se suele utilizar en el Awake() o Start() y colisiones
    private void Start()
    {
        //Busca en el mismo inspector el componente Light
        //lampLight = GetComponent<Light>();

        //Busca el componente en el inspector de los hijos
        lampLight = GetComponentInChildren<Light>();

        //Busca el componente en el inspector de los padres
        //lampLight = GetComponentInParent<Light>();

        //Busca el componente en la escena
        //  - El primero que encuentre (si hay varios)
        //Utilizar solo el componente sea único en la escena
        //lampLight = FindObjectOfType<Light>();
    }

    private void Update()
    {
        lampLight.color = colorLight;
    }
}
```

**Cómo funciona:** el script está en `Components Testing`, que no tiene Light propia. Su hijo `Point Light` sí la tiene, por eso la variante activa es `GetComponentInChildren<Light>()`. La búsqueda se hace **una sola vez** en `Start` y se guarda en `lampLight`. Después `Update` solo usa la referencia para aplicar `colorLight`, que se puede cambiar en el Inspector durante el Play.

#### `Player.cs` y `Enemy.cs` (2023-24): dos scripts que se llaman entre sí
Cada uno tiene una referencia `GameObject` al otro, asignada en el Inspector. Con `GetComponent` obtiene el script del otro para llamar a su función pública de daño.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Player : MonoBehaviour
{
    public float playerHealth;
    public float playerDamage;

    public GameObject enemy;

    private void Update()
    {
        if (Input.GetButtonDown("Jump"))
        {
            Enemy accesToEnemy = enemy.GetComponent<Enemy>();

            accesToEnemy.DamageEnemy(playerDamage);
        }
    }
    public void DamagePlayer(float damage)
    {
        playerHealth -= damage;

        if(playerHealth <= 0)
        {
            Destroy(gameObject);
        }
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Enemy : MonoBehaviour
{
    public float enemyHealth;
    public float enemyDamage;

    public GameObject player;

    public float attackTime = 3;
    private float attackTimer;

    private void Update()
    {
        attackTimer += Time.deltaTime;

        if(attackTimer > attackTime)
        {
            Player accesToPlayer = player.GetComponent<Player>();

            accesToPlayer.DamagePlayer(enemyDamage);

            attackTimer = 0;
        }
    }
    public void DamageEnemy(float damage)
    {
        enemyHealth -= damage;

        if (enemyHealth <= 0)
        {
            Destroy(gameObject);
        }
    }
}
```

**Cómo funciona:**
- `enemy.GetComponent<Enemy>()` busca el componente en **otro** objeto: se llama sobre la variable `GameObject`, no sobre el propio script.
- El Player ataca al pulsar `Jump` (`GetButtonDown`, una vez por pulsación). El Enemy ataca cada `attackTime` segundos (3 por defecto): suma `Time.deltaTime` en un temporizador y lo reinicia tras golpear.
- `DamagePlayer` / `DamageEnemy` son `public` para que el otro script pueda llamarlas. Restan vida y, si llega a 0 o menos, destruyen el propio objeto con `Destroy(gameObject)`.
- La búsqueda se hace en el momento del ataque, no en cada frame. Pero se repite en cada ataque.

> [!NOTE] Ampliación
> Si el otro objeto ya se ha destruido, `enemy`/`player` deja de ser válido y la llamada da error. Además, siguiendo la recomendación de `ComponentsTesting`, la referencia podría obtenerse una sola vez en `Start` y guardarse en un campo de tipo `Enemy`/`Player`.

#### `CopDebugger.cs` y `DriverData.cs` (2022-23): el policía y el conductor
Es el ejemplo de la presentación "un policía pide la documentación a un conductor". La referencia se asigna desde el Inspector y es directamente del tipo del script.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class DriverData : MonoBehaviour
{
    public string myName;
    public int myAge;
    public bool myDriverLicense;

    public void EntregarDatos()
    {
        Debug.Log(myName + myAge + myDriverLicense);
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CopDebugger : MonoBehaviour
{
    public DriverData driver;
    void Start()
    {
        driver.EntregarDatos();
    }
}
```

**Cómo funciona:** el campo `public DriverData driver` aparece en el Inspector del policía y admite cualquier objeto que tenga un `DriverData` (el coche). En `Start`, el policía ejecuta la función pública `EntregarDatos()` del conductor, que escribe en consola su nombre, edad y si tiene carné. Esta es la variante "desde el Inspector": no hay búsqueda, la referencia ya está asignada.

### Cómo funciona
```mermaid
flowchart LR
    A[Start / Awake] -->|GetComponent, GetComponentInChildren,<br/>GetComponentInParent, FindObjectOfType<br/>o referencia del Inspector| B[Referencia guardada en una variable]
    C[Update, cada frame] --> D[Leer inputs:<br/>GetKey / GetButton / GetMouseButton / GetAxis]
    D --> E[Lógica: if con los bool,<br/>movimiento con los float]
    B --> E
    E --> F[Modificar variables o llamar<br/>funciones del otro componente]
```

- Los inputs se leen en `Update`, que se ejecuta cada frame. `...Down` y `...Up` solo son `true` durante un frame.
- Las referencias a componentes se obtienen una vez (en `Start`) y se reutilizan en `Update`, como en `ComponentsTesting`.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Input | Dispositivo de entrada que conecta al jugador con el juego. |
| `KeyCode` | Tipo que identifica una tecla concreta (`KeyCode.K`, `KeyCode.Space`). Se usa con `GetKey`. |
| `GetKeyDown` / `GetKey` / `GetKeyUp` | `true` el frame en que se pulsa / mientras se mantiene / el frame en que se suelta. Igual en `GetButton` y `GetMouseButton`. |
| `Input.GetButton("Nombre")` | Lee un botón definido por nombre en el Input Manager. |
| `Input.GetMouseButton(n)` | Botón del ratón: 0 izquierdo, 1 derecho, 2 medio. |
| `GetAxis` / `GetAxisRaw` | Eje `float` de -1 a 1 con suavizado / solo -1, 0 y 1. |
| Input Manager | Edit > Project Settings > Input Manager: define nombres, botones, Gravity, Dead, Sensitivity... |
| `Input.mousePosition` | Posición del cursor en píxeles de la ventana. |
| `ScreenToWorldPoint` | Convierte una posición de pantalla en un punto de la escena usando la cámara. |
| Componente | Clase (de Unity o script propio) añadida en el Inspector que ejecuta un comportamiento. |
| `GetComponent<T>()` | Busca un componente de tipo `T` en el propio objeto (o en el `GameObject` sobre el que se llama). |
| `GetComponentInChildren` / `InParent` | Busca en los hijos / en el padre y devuelve el primero que encuentra. |
| `FindObjectOfType<T>()` | Busca el componente en toda la escena. Conviene usarlo solo si es único. |

## Errores comunes
- Escribir mal el nombre en `GetButton`/`GetAxis`: es un `string` y debe coincidir exactamente con el Input Manager. Los botones nuevos (`Spin`, `Sprint`) hay que crearlos antes.
- Usar `else if` cuando se quieren detectar varios botones a la vez: solo se cumple la primera condición (comentario de `InputTesting`).
- Varias asignaciones seguidas a la misma variable (`GetMouseButtonFunction` de 2024-25): solo cuenta la última.
- Usar `FindObjectOfType` con varios componentes del mismo tipo en escena: devuelve uno que no es el esperado (la Directional Light en vez de la luz de la lámpara).
- `GetComponent` solo busca en el objeto sobre el que se llama. Si el componente está en un hijo o en el padre, hay que usar `GetComponentInChildren` o `GetComponentInParent`.

## Ejercicios
Del curso 2022-23 (las presentaciones de otros años no incluyen ejercicios).

**Inputs, nivel I**
1. *GetKey y GetButton*: crea una función con tres `Debug.Log()` para los tres tipos de `GetKey()`. Crea tres variables (launch, hold y release button) y otra función que les asigne los tres tipos de `GetButton()`, y muestra el resultado en consola. (Solución: `GetKeyInput` y `GetButtonInput` de `InputTesting`.)
2. *GetMouseButton*: crea una función con tres condiciones (botón izquierdo, derecho y central) que escriban en consola. Si usaste `else if`, quita solo el `else`; si no lo usaste, añádelo. ¿Cuál es la diferencia?
3. *GetAxis*: asigna a `horizontalAxis` y `verticalAxis` los ejes correspondientes, crea un `Vector2` con ellos (`Vector2 myNewVector = new Vector(x, y)`, tal cual en la diapositiva) y muéstralo en consola.
4. *GetAxisRaw*: repite lo anterior con `GetAxisRaw`. ¿Qué diferencia se ve en el `Debug.Log()`?

**Inputs, nivel II**
5. *Cohete*: crea un script con tres variables (activar/desactivar motores con `GetButton("Jump")`, velocidad de escape y gravedad) y una cuarta, la velocidad actual. "Si activo los motores, mi velocidad actual es la velocidad de escape; si los desactivo, es la gravedad". Aplica `transform.position = transform.position + Vector3.up * velocidadActual * Time.deltaTime;` (solución: `Rocket`).
6. *Tanque*: crea un script con velocidad, un `Vector3` de dirección e inputs horizontal y vertical. Asigna la dirección con los inputs (componente Y = 0, `dirección = new Vector3(x, y, z);`) y aplica `transform.position += dirección * velocidad * Time.deltaTime;`. El proyecto tiene el prefab `Tank_Green` pero no la solución.
7. Ajusta la posición del ratón a la resolución con `Mathf.Clamp` (solución: `InputMousePosition` de `InputTesting`).

**Inputs, avanzado**
8. Lanza un láser (un cubo estirado) desde la cámara usando la posición del ratón (solución: `LaserSystem`).

**GetComponent, nivel I**
9. Con una lámpara de ejercicios anteriores, prueba los métodos para acceder a un componente desde el script: desde el Inspector, `GetComponent`, `GetComponentInChildren`, `GetComponentInParent` y `FindObjectOfType` (solución: `LampSettings` / `ComponentsTesting`).
