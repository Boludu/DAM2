# 05 · Programación I: variables, operaciones, condicionales y funciones

> **Fuentes:** presentaciones `U02_Introducción a la programación/2024-25_Unidad 2 - Introducción a la Programación.pptx`, `…2024-25_Unidad 2 - Programación I_ Variables.pptx`, `…Programación II_ Operaciones.pptx`, `…Programación III_ Condicionales.pptx`, `…Programación III_ Funciones.pptx` · `U03_Programación/2023-24_Unidad 3 - *.pptx` (mismas 5) · `U02_Introducción a la programación/2022-23_Unidad 2 - *.pptx` (Introducción, Variables, Operaciones, Condicionales, Funciones, Ejercicios Programación) · `U03_Programación/2021-22_Unidad 3_Introducción_Programación.pdf` · `U02_Componentes de Unity y Scripts/2025-26_Unidad 2_ Introducción a los Scripts.pptx`, `…Programar en Unity.pptx`, `…Programar en Unity II.pptx` · guion docente `U02_Componentes de Unity y Scripts/2025-26_U02_Componentes de Unity y Scripts.odt` (apartado 2.2, Introducción a los Scripts)
> · proyectos `U02_Introducción a la programación/2024-25_U2_IntroProgramacion` (Unity 2022.3.47f1) · `U03_Programación/2023-24_U3_IntroProgramacion` (2022.3.10f1) · `U02_Introducción a la programación/2022-23_U2_IntroProgramacion` (2021.3.2f1) · `U03_Programación/2021-22_Programación/U3_Abstraccion` y `U3_Vectores&Tiempo` (2020.3)
> **Versiones:** base 2024-25 (presentaciones más completas junto a 2023-24 y proyecto con un script por concepto, comentado) · 2023-24: presentaciones casi idénticas a 2024-25; añadido el repaso de lenguajes por campo, `LightControlExample`, `ConditionalTest` y la variante de `HelloWorld` · 2022-23: añadidos resta de vectores, ejercicios de condicionales y funciones, `GestionFruteria`, `Calculator`, `DriverData`/`CopDebugger`, `LampController`, `Rocket` y el repaso (`Header`/`Range`) · 2021-22: añadidos pilares de la POO, `array[]`, `switch`, y el ejemplo de combate `FightController`/`Player`/`Enemy` y `PlayerMovement` · 2025-26: mismas explicaciones que 2024-25 (nivel medio de lenguajes, `print()`, ejemplo de `actualTime`); sin proyecto; del guion docente (.odt, apartado 2.2): principios de la programación, ejemplos por nivel de lenguaje, ventajas de C#, script de ejemplo `PlayerController`, detalle y ejemplos de `Awake`/`Start`/`Update`/`FixedUpdate`/`LateUpdate`, clase `Enemy`, tabla de tipos con ejemplos y los tres tipos de funciones
> **Anterior:** [04 · Introducción al Game Feel](04-game-feel.md) · **Siguiente:** [06 · Programación II: Inputs y GetComponent](06-inputs-getcomponent.md)

## Objetivos
- Crear, nombrar y ejecutar un script de C# en Unity y entender su estructura (librerías, clase, variables, métodos).
- Conocer el ciclo de frames (`Awake`, `Start`, `FixedUpdate`, `Update`, `LateUpdate`) y para qué sirve `Time.deltaTime`.
- Declarar variables públicas y privadas de los tipos básicos (`int`, `float`, `char`, `string`, `bool`) y referencias a clases y estructuras (`Light`, `Color`, `Vector3`).
- Operar con variables: aritmética, módulo, operadores compuestos (`+=`) e incremento (`++`), temporizadores.
- Escribir condicionales con comparadores y operadores lógicos.
- Crear funciones `void` y con retorno, con variables locales y parámetros, y llamarlas desde otro script.

## Teoría

### Programación y lenguajes
Programar es **crear instrucciones para que sean interpretadas por una computadora**. El programa debe cumplir con su diseño previo, ser claro y limpio, ser lo más eficiente posible y poder ejecutarse en distintas plataformas.

El guion docente de 2025-26 lo concreta para los videojuegos: programar es **definir cómo los objetos del juego se comportan, reaccionan e interactúan entre sí** dentro del motor. Un programa es una secuencia lógica de instrucciones organizadas para un objetivo concreto: controlar movimientos, gestionar la física, detectar colisiones, reproducir sonidos o crear sistemas de juego complejos. A los principios anteriores (instrucciones claras y legibles para otros, código eficiente sin operaciones innecesarias, funcionar en PC, móvil, consola, web…) añade que el código debe ser **escalable y modular**, para poder reutilizarlo en otros contextos.

Los lenguajes de programación facilitan la comunicación con la computadora y describen las instrucciones de forma lógica y ordenada. Se clasifican por su nivel de abstracción:

| Nivel | Características | Ejemplo (guion 2025-26) |
| --- | --- | --- |
| Lenguaje de máquina | Instrucciones binarias (0 y 1). Entendible por la computadora; complejo y poco útil para escribir a mano. | N/A |
| Bajo nivel (ensamblador) | Poca abstracción, representación simbólica, control preciso del hardware. Lenguaje complejo y poco portable. | ASM |
| Nivel medio | Abstracción intermedia: combina características de bajo y alto nivel y permite controlar el hardware de forma más sencilla. Usos: sistemas operativos, controladores, juegos, aplicaciones de alto rendimiento (curso 2023-24). | C, C++ |
| Alto nivel | Mejora la abstracción, fácil de entender para los humanos y portable, sintaxis cercana al inglés o a las matemáticas. Se traduce al lenguaje de máquina (traductores y compiladores). | Python, Java, C#… |

El curso 2023-24 repasa en qué campo destaca cada lenguaje: **Python** (web con Django/Flask, ciencia de datos, automatización, IA), **Ruby** (web con Ruby on Rails, automatización, análisis de datos), **Java** (aplicaciones, móviles, web, juegos), **JavaScript** (web, aplicaciones interactivas, juegos web), **C++** (sistemas, software de alto rendimiento, videojuegos y gráficos 3D, tiempo real) y **C#** (software para Windows, aplicaciones, móviles, videojuegos). Cada lenguaje se usa más en un campo porque está diseñado para esa función, es más eficiente o sencillo para ella, tiene una comunidad detrás o es más compatible con los sistemas operativos de ese campo.

**C#** fue creado por Microsoft (2000), deriva de C y C++, es sencillo y fácil de aprender, tiene una gran comunidad y es el lenguaje que usa Unity. El guion 2025-26 añade que nació dentro del entorno **.NET** y resume sus ventajas: sintaxis clara y parecida a C/C++ o Java, gran soporte documental y comunidad, compatible con múltiples plataformas y muy integrado en Unity, con soporte oficial y API completa. Es un lenguaje de alto nivel **orientado a objetos**: en Unity, cada script de C# define una clase que puede funcionar como componente de un GameObject. Documentación: [Microsoft](https://learn.microsoft.com/es-es/dotnet/csharp/) · [Unity](https://docs.unity3d.com/Manual/index.html).

### Programación orientada a objetos
C# es un lenguaje orientado a objetos:
- **Clases y objetos**: la clase es una plantilla para crear objetos con propiedades (variables) y funciones (métodos).
- **Encapsulamiento**: agrupa datos y comportamientos y protege el acceso (`public` / `private`).
- Otros conceptos: herencia, polimorfismo, interfaces, eventos…

Ejemplo de clase del guion 2025-26:

```csharp
public class Enemy : MonoBehaviour
{
    public int health = 100;
    public void TakeDamage(int amount)
    {
        health -= amount;
    }
}
```

`public class Enemy` define la clase, `health` es un **atributo** (variable) y `TakeDamage` es una **función (método)** que modifica el estado interno de la clase.

El curso 2021-22 lo resume con los cuatro pilares de la POO: **abstracción** (definir los atributos y métodos de una clase), **encapsulamiento** (proteger la información de manipulaciones no autorizadas), **herencia** (las clases hijo heredan atributos y métodos de las clases padre) y **polimorfismo** (la misma orden a varios objetos hace que respondan de maneras diferentes).

![Pilares de la programación orientada a objetos (2021-22)](img/05/pilares-poo.png)

**Componente y script** son lo mismo para Unity: ambos son clases y Unity los ejecuta por igual; la única diferencia son los atributos y comportamientos que contienen. En 2022-23 se dice así: los componentes son scripts creados y proporcionados por Unity, y los scripts son los que crea el usuario. Todo script hereda de `MonoBehaviour`, la clase de Unity que le da los métodos del ciclo de frames (curso 2021-22).

### Crear y usar un script
- Crear una carpeta `Scripts` y guardar ahí siempre los scripts.
- Crear el script en la ventana Project (**Create > C# Script**) o desde el Inspector con **Add Component** (en este caso se crea en `Assets` y hay que moverlo a su carpeta).
- Nombre en **PascalCase**, siempre, y **nunca repetir un nombre** en el mismo proyecto.
- Abrir: doble clic en el script desde Project o desde el Inspector.
- Redactar: crear variables y funciones e incluirlas en el ciclo de frames (`Start`, `Update`, `Awake`, `FixedUpdate`, `LateUpdate`…).
- Ejecutar: activar el **Play Mode**. El script lo ejecuta el objeto, así que **siempre debe estar añadido a un GameObject**.

### Convenciones de escritura
- **PascalCase**: primera letra de cada palabra en mayúscula → clases y funciones (`PlayerController`).
- **camelCase**: igual, pero la primera letra en minúscula → variables (`playerSpeed`).
- Nombres descriptivos: todo debe tener un nombre que describa lo que es o lo que hará. No usar nombres de funciones del sistema (librerías de Unity o de C#) (curso 2021-22).
- Orden y limpieza: dejar los espacios necesarios, respetar corchetes y tabulaciones. En 2022-23 se propone el orden *variables → ciclos de tiempo → funciones*.
- Cerrar cada línea con `;` y cada función con `( )` y `{ }`.
- `//` crea un comentario: no afecta al código y sirve para tomar apuntes.

> [!NOTE]
> Las presentaciones de 2022-23 y 2023-24 llaman "CamelCase" a ambas convenciones (y la de funciones de 2025-26 escribe `FunctionNameCamelCase` en el ejemplo de `public`/`private`). Desde 2024-25 se distinguen PascalCase (clases y funciones) y camelCase (variables), que es lo que sigue este documento.

### Estructura de un script
Un script es un archivo de texto con extensión `.cs` que contiene una clase; esa clase define un comportamiento que se puede añadir a un GameObject. Tiene cinco partes: **librerías** (`using`), **clase**, **variables**, **métodos de Unity** (ciclo de frames) y **métodos creados**.

![Estructura de un script: librerías, clase, variables, funciones de Unity y funciones propias](img/05/estructura-script.jpg)

En la captura, `HelloWorld` declara `public string helloWorldString = "Hello World!";`, el `Start()` llama a `PrintHelloWorld();` y esa función hace `Debug.Log(helloWorldString);`. Los comentarios explican cada parte: las librerías "permiten ejecutar ciertas funciones" y la librería de Unity "facilita la programación y añade más funciones".

El guion 2025-26 muestra la misma estructura con un `PlayerController`:

```csharp
using UnityEngine; // Librerías necesarias

public class PlayerController : MonoBehaviour  // Clase
{
    // Variables
    public float speed = 5f;

    // Métodos de Unity (ciclos)
    void Start()
    {
        // Se ejecuta una sola vez al inicio
    }

    void Update()
    {
        // Se ejecuta una vez por frame
    }

    // Métodos personalizados
    void MovePlayer()
    {
        // Código propio
    }
}
```

- **Librerías (`using`)**: importan funcionalidades de Unity o del sistema; `using UnityEngine;` da acceso a clases como `GameObject`, `Transform` o `Rigidbody`.
- **Clase (`class`)**: la estructura fundamental del script. Debe heredar de `MonoBehaviour` para funcionar como componente y ejecutarse dentro del motor.
- **Variables**: los datos que usa el script (posiciones, velocidades, referencias a objetos…), públicas (visibles en el Inspector) o privadas.
- **Métodos**: bloques de código que realizan acciones; unos son de Unity (`Start`, `Update`, `FixedUpdate`…) y otros los crea el desarrollador.

### Frames y `Time.deltaTime`
- Un **frame** es una imagen individual mostrada; la secuencia genera la ilusión de movimiento. Más frames, más suavidad y fluidez. En cada frame se calcula la visualización del siguiente.
- El juego procesa toda la información en cada frame: a 30 FPS tarda 0,033 s; a 60 FPS, 0,016 s. El tiempo de cada frame varía según los cálculos.
- Más frames dan más precisión, y eso afecta a la detección de colisiones y a la velocidad a la que se mueven los objetos.
- Cada ordenador procesa el juego a una velocidad: unos pasan de 60 FPS y otros llegan justos a 30. Si en cada frame se hace un cálculo, en un segundo el resultado será mucho mayor en un ordenador que en otro.
- **`Time.deltaTime`** es una variable de la clase `Time` que indica el tiempo transcurrido desde el último frame. Con ella los cálculos son consistentes y predecibles: al multiplicar por `Time.deltaTime` el cálculo pasa a segundos y no depende de los frames, que son imprecisos y cambiantes (repaso 2022-23).

### Ciclo de frames (métodos de Unity)
En cada frame el código se ejecuta **de arriba hacia abajo**, por secciones marcadas con `{ }` y siguiendo una jerarquía: siempre hay un método "padre" que inicia la ejecución (2025-26). Cuando una línea llama a una función, primero se ejecuta su contenido y después continúa. **El orden importa.**

| Método | Cuándo se ejecuta | Uso |
| --- | --- | --- |
| `Awake()` | Una vez, al iniciar el juego | Configurar referencias a otros objetos o componentes (`GetComponent()`) |
| `Start()` | Una vez, en el primer frame en que el objeto está activo (después de `Awake`) | Configurar las propiedades del propio objeto |
| `FixedUpdate()` | Cada frame, duración **constante** (intervalo fijo sincronizado con las físicas; 50 veces por segundo por defecto, guion 2025-26) | Lógica relacionada con las físicas |
| `Update()` | Cada frame, duración **variable** | Lógica del juego (gameplay) |
| `LateUpdate()` | Cada frame, duración variable, después del resto | Ajustes o cálculos que deben ir al final |

```mermaid
flowchart LR
    A["Awake()"] --> S["Start()"] --> F["FixedUpdate()"] --> U["Update()"] --> L["LateUpdate()"]
    L -- siguiente frame --> F
```

El guion 2025-26 detalla cada método con un ejemplo:

- **`Awake()`**: se llama una sola vez, al cargar el objeto o la escena. Ideal para asignar referencias o inicializar variables antes de que empiece la simulación. El guion indica que se ejecuta incluso si el objeto está desactivado.

  ```csharp
  void Awake()
  {
      player = GameObject.Find("Player");
  }
  ```

- **`Start()`**: una vez, justo antes del primer frame en que el objeto está activo. Para valores iniciales, preparar animaciones o parámetros que dependen de otros componentes.

  ```csharp
  void Start()
  {
      speed = 5f;
  }
  ```

- **`Update()`**: una vez por frame, así que su frecuencia depende de los FPS (60 FPS → 60 llamadas por segundo). Para lógica general: movimiento, entrada del usuario, animaciones. `Time.deltaTime` hace que el movimiento sea uniforme con cualquier FPS.

  ```csharp
  void Update()
  {
      transform.Translate(Vector3.forward * speed * Time.deltaTime);
  }
  ```

- **`FixedUpdate()`**: a intervalos constantes, sincronizado con el motor de físicas (por defecto, **50 veces por segundo**). Para movimientos y cálculos físicos: colisiones, fuerzas, gravedad.

  ```csharp
  void FixedUpdate()
  {
      rb.AddForce(Vector3.forward * force);
  }
  ```

- **`LateUpdate()`**: después de `Update()`. Para ajustes que dependen de objetos ya actualizados, como cámaras que siguen al jugador o la sincronización final de animaciones.

La diferencia clave: `Update()` = lógica general (flujo visual); `FixedUpdate()` = física (tiempo fijo y preciso).

> [!NOTE] Ampliación
> Más exactamente, `Awake()` se ejecuta aunque el **componente** (script) esté desactivado, pero no mientras el **GameObject** esté inactivo: en ese caso se llama cuando el objeto se activa por primera vez. Los 50 por segundo de `FixedUpdate` corresponden al *Fixed Timestep* de 0,02 s (Project Settings > Time).

Referencia: [orden de ejecución en el manual de Unity](https://docs.unity3d.com/es/530/Manual/ExecutionOrder.html). Para empezar, un script nuevo solo necesita `private void Start() { }` y `private void Update() { }`.

### `Debug.Log()`
Escribe en la consola de Unity mensajes, valores, componentes… Funciona igual que `print()`. Sirve para averiguar el valor de un resultado o una variable, comprobar si una función o condición se ejecuta y prototipar o entender cómo funciona el código. En 2022-23 se indica que sustituye al `Console.WriteLine("Texto")` de C#. Para unir texto y valores se usa `+`: `Debug.Log("Update" + Time.deltaTime);`.

### Variables
Una variable es una **sección de memoria reservada para almacenar un valor**, con un nombre que describe "aquello que guarda" (manzanas, gemas de poder, velocidad acumulada…). Su valor puede variar y se usa para operar o consultar. Hay que operar siempre con variables del mismo tipo: los tipos son "incompatibles" entre ellos (cursos 2021-22 y 2022-23).

Se declara con encapsulamiento, tipo y nombre en camelCase; se cierra con `;` y puede tener un valor inicial:

```
encapsulado tipo nombreVariableCamelCase = valor ;
```

**Encapsulamiento**
- `public`: aparece en el Inspector y cualquier script del proyecto (y Unity) puede acceder a ella y modificarla.
- `private`: no se muestra en el Inspector; solo se usa en el propio script.

**Tipos básicos**

| Tipo | Guarda | Ejemplo de las diapositivas |
| --- | --- | --- |
| `int` | Números enteros (de *integer*): 0, 1, 6, 18, 256… | `public int superMarioLifes = 5 ;` |
| `float` | Números con decimales (coma flotante). En código, se escribe una `f` al final y se usa el punto: `0.8f` | `public float starFoxShipSpeed = 250.65f ;` |
| `char` | Un solo carácter, entre apóstrofes | `public char characterLetter = 'Z' ;` |
| `string` | Cadena de caracteres (texto), entre comillas | `public string characterName = "Silver" ;` |
| `bool` | Valor lógico `true` o `false`, sin comillas. Por defecto, `false` (2021-22) | `public bool isThereACake = true ;` |

El guion 2025-26 resume los tipos con estos ejemplos (sin encapsulamiento): `int score = 0;`, `float speed = 5.5f;`, `bool isAlive = true;`, `string playerName = "Alex";` y `Vector3 position = new Vector3(0, 1, 0);` (coordenadas 3D x, y, z). Las variables públicas se editan desde el Inspector, así se ajusta el comportamiento sin tocar el código.

Existen más tipos, menos conocidos o menos usados. El curso 2021-22 nombra también `array[]`: una lista ordenada de variables del mismo tipo de dato.

**Clases y estructuras como tipo** (se retoma en temas posteriores)
- **Clases** (color verde claro en el editor): una variable cuyo tipo es un componente o un script crea una **referencia** a él. A través de la referencia y un punto `.` se accede a sus variables y funciones públicas para modificar su comportamiento u obtener valores: `encapsulado ComponentName unityComponentReferenceName ;`, `encapsulado ScriptName scriptReferenceName ;`. Ejemplos de las diapositivas: `private Rigidbody rb;`, `private Transform cameraTransform;`, `private InputManager inputManager;`, `private PlayerManager playerManager;`.
- **Estructuras** (color verde pistacho): tipos de datos simples, compactos y personalizados, más eficientes que las clases, que simplifican la programación. La más usada es `Vector3` (o `Vector2`). Ejemplos: `public Vector3 moveDirection;`, `private Vector3 targetPosition;`. El ejemplo de 2025-26 accede a un componente `Light` para cambiar su color con una variable `Color`.
- `GameObject` y `Transform` siempre forman parte del objeto y no hace falta declararlos (repaso 2022-23).

### Operaciones
| Operador | Operación |
| --- | --- |
| `+` | Suma |
| `-` | Resta |
| `*` | Multiplicación |
| `/` | División |
| `%` | Módulo: el resto de una división entre dos valores. Muy usado en condicionales: "cada vez que el resto sea 0, ejecuta algo". Ejemplo: `Debug.Log(intNumber % 2);` |

Restando dos vectores se obtiene la **dirección** de uno a otro; cada componente se resta por separado: `Vector3 direction = B - A;` (curso 2022-23).

**Simplificar operaciones**
- **Operación repetida (o de incremento)**: se acumula sobre su propio valor cada vez que se ejecuta (por ejemplo, en cada frame): velocidad, tiempo, fuerza, daño, coleccionables… El operador va delante del `=`: `result = result + a + b;` equivale a `result += a + b;`.
- **Acumular tiempo**: `actualTime += Time.deltaTime;`. Al ser una variable, es fácil hacer un "reset" (2025-26). Con el tiempo acumulado se puede calcular, por ejemplo, una velocidad que crece: `speed = acceleration * actualTime;`.
- **Por unidad**: suma o resta de 1 en 1 escribiendo el operador dos veces (`++jumpCount;`, `jumpCount++;`, `--jumpCount;`, `jumpCount--;`). Delante de la variable, primero opera y luego tiene en cuenta el valor; detrás, primero tiene en cuenta el valor y luego opera. Se usa sobre todo con `int` (monedas, combos, saltos acumulados…).

### Condicionales
Permiten ejecutar código solo cuando se cumple una condición: si se cumple, ejecuta la parte "true"; si no, ejecuta la parte "false" o la ignora y continúa.

```mermaid
flowchart LR
    C{"¿Cumple la condición?"} -- True --> T["Ejecuta la parte true"]
    C -- False --> F["Ejecuta la parte false"]
```

- `if` → "si cumple la condición", ejecuta este código.
- `else if` → "si se cumplen estas otras condiciones", ejecuta este otro. Se pueden encadenar tantos como se quiera, y cada uno lleva su condición.
- `else` → "en cualquier otro caso". Es el único que no lleva condición.
- La condición va entre paréntesis `( )` y el código que ejecuta, entre llaves `{ }`.

```
if ( condición )
{
    //Code A
}
else if ( condición )
{
    //Code B
}
else
{
    //Code C
}
```

El curso 2021-22 añade **`switch`**, que ejecuta un código u otro según el valor de una variable.

**Comparadores y operadores lógicos**

| Expresión | Significado |
| --- | --- |
| `variableA > variableB` / `>=` | Mayor / mayor o igual |
| `variableA < variableB` / `<=` | Menor / menor o igual |
| `variableA == variableB` | Igual |
| `variableA != variableB` | Distinto |
| `variableBool == true` (o `variableBool`) | Es verdadera |
| `variableBool == false` (o `!variableBool`) | Es falsa |
| `conditionA && conditionB` | AND: se deben cumplir todas |
| `conditionA \|\| conditionB` | OR: basta con cumplir una (la barra `\|` se escribe con Alt Gr + 1) |
| `!variableBool` | NOT: niega la booleana |

Las diapositivas de 2023-24/2024-25 terminan con una captura que repasa todos los casos; es el mismo código que la función `MyConditions()` de [`Calculator.cs`](#calculatorcs-2022-23).

### Funciones
Una función (o método) es una **sección de código que ejecuta un comportamiento o un cálculo**. Siempre lleva paréntesis `( )` y encierra su código entre `{ }`. **Solo se ejecuta cuando se la "llama"** desde el ciclo de frames (o desde otra función). Se nombra en PascalCase con un nombre que describa lo que hace:

```
encapsulation type FunctionNamePascalCase ( ) { }
```

Puede recibir parámetros, hacer operaciones y devolver un valor o simplemente ejecutar una acción. Ejemplo del guion 2025-26:

```csharp
void Jump()
{
    rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);
}
```

Según quién las define, el guion distingue tres tipos: **de Unity** (métodos predefinidos por el motor: `Start`, `Update`, `FixedUpdate`…), **de usuario** (las crea el programador) y **de sistema** (de bibliotecas externas, por ejemplo `Mathf.Abs()` o `Debug.Log()`).

- `public`: cualquier script puede acceder a ella, y Unity puede ejecutarla mediante **Eventos**.
- `private`: solo se usa en el propio script.

**Tipos de funciones**
- **`void`**: no devuelve ningún valor, simplemente ejecuta el código.
- **`int`, `float`, `bool`…**: funcionan como una variable que hace un cálculo. Además de ejecutar el código, **devuelven** un valor del tipo indicado con `return` en la última línea.

```
private void MovePlayer ( )
{
    //Code executed by this function
}

private float SpeedAmount ( )
{
    //Code executed by this function
    return speed ;
}
```

**Ejecutar una función**
- `void`: en la línea donde debe ejecutarse se escribe su nombre, `( )` y `;`. Cuando el programa lee esa línea, ejecuta la función (de arriba hacia abajo): `MovePlayer ( ) ; //Execute MovePlayer()`.
- Con retorno: se usa igual que una variable: `Vector3 movement = transform.forward * SpeedAmount ( ) * Time.deltaTime ;`.

Las diapositivas muestran un `Update()` que solo llama a funciones (`ManageCollision();`, `Gravity();`, `Movement();`, `Rotation();`): el repaso de 2022-23 recomienda dejar los métodos de Unity casi vacíos y poner cada comportamiento en su propia función.

**Variables dentro de funciones** (se ven en azul cielo en el editor). Solo existen dentro de la función:
- **Variables de la función**: se escriben solo con tipo y nombre (sin encapsulamiento) y casi siempre necesitan un valor al crearse. Se puede repetir el mismo nombre en varias funciones (`float actualSpeed = speed;` en `MovePlayer()` y `float actualSpeed = rotationSpeed;` en `RotatePlayer()`).
- **Parámetros**: se declaran dentro del paréntesis y reciben su valor desde fuera al llamar a la función, que depende de ellos para funcionar:

```
private void MovePlayer ( float actualSpeed )
{
    //Code executed by this function
    //using actualSpeed
}
private void Update ( )
{
    //Code executed
    MovePlayer ( speed ) ;
}
```

**Llamar a una función desde otro script**
1. Crear una variable de referencia al script que contiene la función.
2. Asignar el script desde el Inspector (o con `GetComponent`, ver [tema 06](06-inputs-getcomponent.md)).
3. Escribir la referencia, un punto y la función pública con sus paréntesis (y parámetros, si los tiene). Si devuelve un valor, se usa como una variable y no tiene por qué cerrar la línea.

## Ejemplo práctico: IntroProgramacion (2024-25)

### Objetos de la escena
El proyecto 2024-25 tiene una escena por bloque; en `IntroProgramación.unity` cada concepto está en su propio GameObject (todos desactivados salvo uno, para activarlos de uno en uno en clase):
- **HelloWorld.unity** → **GameObject**: `HelloWorld`, `ExecutionOrder` · **Cube**: `TestFrames`.
- **IntroProgramación.unity** → **Variables** (inactivo): `Variables` (`playerLifes = 50`, `playerSpeed = 0.008`, `playerName = Mario`…) · **Ejemplo - DonkeyKong Variables** (inactivo): `DonkeyKongPlayer` (`playerLifes = 5`, `playerBannanas = 85`, `playerSpeed = 1.19`…) · **Operaciones** (inactivo): `Operaciones` (`numberA = 12`, `numberB = 3`) · **Condicionales** (inactivo): `Condicionales` · **Funciones** (inactivo): `Funciones` · **Inputs** (inactivo) y **Ejemplo - SuperMarioWorld**: scripts de inputs, ver [tema 06](06-inputs-getcomponent.md).
- **LightController.unity** → **LightController**: `LightController` (`luzA`, `luzB`, `luzC` = las Point Light de los tres prefabs **Lamp**, `delayTime = 0.1`, `colorA` naranja, `colorB` azul, `colorC` verde) · **Components Testing** (inactivo): `ComponentsTesting` ([tema 06](06-inputs-getcomponent.md)).
- **EsceneFruits.unity**: granja y tienda decorativas para el ejercicio de la frutería (sin scripts).

### Scripts

#### `HelloWorld.cs`
El primer script: escribe en consola una vez en `Start` y en cada frame en `Update`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class HelloWorld : MonoBehaviour
{
    // Start is called before the first frame update
    private void Start()
    {
        print("Hello world!");
    }

    // Update is called once per frame
    private void Update()
    {
        print("CEF Animacion");
    }
}
```

**Cómo funciona:** `print()` hace lo mismo que `Debug.Log()`. Al pulsar Play, "Hello world!" aparece una sola vez y "CEF Animacion" se repite en cada frame, lo que deja ver la diferencia entre `Start` y `Update`.

> [!TIP] Alternativa (2023-24)
> El `HelloWorld` de 2023-24 cuenta frames con dos variables privadas para comparar `Update` y `FixedUpdate`:
> ```csharp
> private void Update()
> {
>     numA++;
>     Debug.Log(numA);
> }
>
> private void FixedUpdate()
> {
>     numB++;
>     Debug.Log(numB);
> }
> ```
> Los dos contadores avanzan a ritmos distintos porque `FixedUpdate` tiene una duración fija y `Update` depende de los FPS.

#### `ExecutionOrder.cs`
Solución del **Ejercicio 4 (Dibujar en consola)**: un `print` en cada método del ciclo de frames.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class ExecutionOrder : MonoBehaviour
{
    private void Awake() //Se ejecuta el primer frame
    {
        print("Awake");
    }

    private void Start() //Se ejecuta el primer frame después de Awake
    {
        print("Start");
    }

    //Estas funciones se ejecutan en cada frame
    //Son bucles
    private void FixedUpdate() //Sirve para cálculo de físicas y es el primero en ejecutarse y los frames son constantes
    {
        print("FixedUpdate");
        Debug.Log(Time.deltaTime); //
    }
    private void Update() //Se utiliza para diferentes cosas y la duración de frames puede variar
    {
        print("Update");
        Debug.Log(Time.deltaTime);
    }
    private void LateUpdate()//Se utiliza operaciones secundarias y la duración de frames puede variar
    {
        print("LateUpdate");
    }
}
```

**Cómo funciona:** en consola aparecen primero "Awake" y "Start" (una sola vez) y después, en bucle, "FixedUpdate", "Update" y "LateUpdate". El `Time.deltaTime` de `FixedUpdate` es siempre el mismo (paso fijo de físicas), mientras que el de `Update` cambia de un frame a otro.

#### `TestFrames.cs`
Demuestra el problema de mover sin `Time.deltaTime`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class TestFrames : MonoBehaviour
{

    //Aquí

    // Start is called before the first frame update
    void Start()
    {
        Application.targetFrameRate = 60;
    }

    // Update is called once per frame
    void Update()
    {
        transform.position = transform.position + Vector3.right * 2;
    }
}
```

**Cómo funciona:** `Application.targetFrameRate = 60` fija los FPS objetivo. En cada `Update` el cubo avanza 2 unidades a la derecha **por frame**: su velocidad real depende de los FPS. Cambiando `targetFrameRate` el cubo va más rápido o más lento, que es lo que explica la teoría de frames.

> [!NOTE] Ampliación
> La versión independiente de los FPS sería `transform.position += Vector3.right * 2 * Time.deltaTime;` (2 unidades por segundo), la misma fórmula que usan `Rocket.cs` y `PlayerMovement.cs` más abajo.

`TestingAddComponent.cs` es la plantilla vacía de Unity (`Start` y `Update` sin contenido), creada desde **Add Component** para ver que el script aparece en `Assets`; no está en ninguna escena.

#### `Variables.cs`
Catálogo comentado de tipos de variable y primer acceso a un componente por referencia.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Variables : MonoBehaviour
{
    public float totalNumeros;
    //Variables del script
    //Si no se le da un valor, el valor será 0, null o false;
    //Predominará el valor del inspector

    //Tipo "int" --> Números enteros
    public int playerLifes;
    public int playerCoins;
    public int bulletsNumber;
    public int jumpCount;
    public int playerLevel;

    //Tipo "float" --> Números decimales //añadir "f"
    public float playerSpeed = 1.89f;
    public float actualHealth;
    public float damageMult = 1.5f;
    public float playerExp;

    //Tipo "char" --> Solo añade 1 caracter // El valor se añade siempre entre ''
    public char playerRange = 'R';

    //Tipo "string" --> Añade texto (cualquier tipo de caracter) // El valor se añade siempre entre " "
    public string playerName = "Mario";
    public string npcDialogue;
    public string objDescription;

    //Tipo "bool" --> Áñade una variable de únicamente dos valores true o false
    public bool isGrouded;
    public bool isDoorOpen;
    private bool jumpButton; //Al estar controlado de forma automática puede ser "private"

    //Tipos de estructura --> Ofrece un valor compuesto e incluso valores predefinidos y operaciones
    public Color testingColor;
    public Vector3 myVector;
    public KeyCode myKey;

    //Tipos de clase --> Acceso a otras clases (componentes y scripts) y a todas sus variables y funciones públicas
    public Light lightControl;
    public float lightIntensityControl;

    //Se usarán a partir de aquí------------

    private void Start()
    {
        //testingColor = Color.yellow;
        //testingColor = new Color(0.2f, 0.8f, 0.3f, 1f); //Asignar nuevo color
    }

    void Update()
    {
        Debug.Log(playerLifes);
        Debug.Log(playerSpeed);

        //El lerp permite interpolar de un colo A (inicial) a un color B (final) según una velocidad (en este caso "playerSpeed")
        testingColor = Color.Lerp(testingColor, Color.cyan, playerSpeed);

        //Se utiliza la referencia a la clase "Light", lightControl, para cambiar la intensidad desde este script
        //¿Cómo? Se cambiará la intensidad del componente "Light"
        //1. Llamar a la refencia (acceso al componente)
        //2. Acceder a la veriable (añadiendo ".nombreParámetro")
        //3. Asignando nuevo valor
        lightControl.intensity = lightIntensityControl;
        lightControl.color = testingColor;



        totalNumeros = 2 + 6 + 8;
        Debug.Log("El total de num es " + totalNumeros);
    }
}
```

**Cómo funciona:**
- Los comentarios recogen dos reglas: una variable sin valor vale `0`, `null` o `false`, y **el valor del Inspector manda** sobre el escrito en el código (en la escena, `playerLifes = 50` y `playerSpeed = 0.008`, no `1.89f`).
- `jumpButton` es `private` porque se controla desde el código y no hace falta verlo en el Inspector.
- `Color`, `Vector3` y `KeyCode` son estructuras; `Light` es una clase (componente). En `Update`, la referencia `lightControl` se usa en tres pasos: llamar a la referencia, acceder a la variable con `.intensity` / `.color` y asignar el nuevo valor.
- `Color.Lerp(testingColor, Color.cyan, playerSpeed)` interpola el color hacia el cian en cada frame, a la velocidad `playerSpeed`.
- `totalNumeros = 2 + 6 + 8;` es una primera operación y `"El total de num es " + totalNumeros` concatena texto y número en el `Debug.Log`.

> [!TIP] Alternativa (2023-24)
> `TiposVariable.cs` (2023-24) es la misma lista resumida (`int`, `float`, `string`, `bool`, `Light`, `Color`) con la regla escrita en un comentario: `encapsulado tipo nombreDescriptivo;`.

#### `DonkeyKongPlayer.cs`
Ejemplo de clase: las variables de un personaje de Donkey Kong agrupadas por estadísticas, movimiento, inputs y ataque (en la línea del **Ejercicio 5, Creación de ficha**).

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class DonkeyKongPlayer : MonoBehaviour
{
    //Stats
    public int playerLifes;
    public int playerBannanas;
    public bool isDiddyHere;

    //public string letterCollected;
    //public char letterK;
    //public char letterO;
    //public char letterN;
    //public char letterG;
    public int letterCollected;

    //Movement
    public float playerSpeed;
    public float playerAcceleration;
    public float playerRollSpeed;
    public float jumpForce;
    public float jumpForceMult;

    //Inputs
    public bool rightButton = true;
    public bool leftButton;
    public bool playerJump;
    public bool rollButton;
    public bool changeCharacter;

    public string characterName;

    //Attack
    public bool isKongAttacking;

    private void Start()
    {
        //Debug.Log("Hello World");
        //print("Hello World" + 6 + 'C');
        Debug.Log("Su nombre es "+ characterName + "Tiene una velocidad de " + playerSpeed + ". Su estado de ataque es " + isKongAttacking + " y le quedan " + playerLifes);
    }
}
```

**Cómo funciona:** en `Start` un solo `Debug.Log` redacta la ficha concatenando texto y variables de distintos tipos. Las líneas comentadas muestran la alternativa con `char` para las letras K-O-N-G, que al final se sustituye por un `int letterCollected`. Como todos los campos son públicos, se pueden poner varios personajes con el mismo script y valores distintos en el Inspector.

#### `Operaciones.cs`
Todas las operaciones de la presentación, una tras otra, en `Update`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Operaciones : MonoBehaviour
{
    public float numberA; //Un número A
    public float numberB; //Un número B

    private float result; //Guardar el valor de cada operación

    public float playerStep;
    private float playerNextStep;

    private float timeCount;

    private int coinsCount;

    private void Update()
    {
        //Suma
        result = numberA + numberB;

        //Debug.Log(result);

        //Resta
        result = numberA - numberB;

        //Debug.Log(result);

        //Multiplicación
        result = numberA * numberB;

        //Debug.Log(result);

        //División
        result = numberA / numberB;

        //Debug.Log(result);

        //Operador módulo
        result =  numberA % numberB;

        //Debug.Log(result);

        //--------------------------
        //Acumular una variable sobre el valor de otra (en cada frame porque está en el Update)
        //playerNextStep = playerNextStep + playerStep;
        playerNextStep += playerStep;

        //Debug.Log(playerNextStep);

        //Temporizador
        //timeCount = timeCount + Time.deltaTime;
        timeCount += Time.deltaTime;

        //Debug.Log(timeCount);

        //Acumular de 1 en 1
        //coinsCount = coinsCount + 1; ---> Primera versión extendida de acumular 1 sobre la variable
        //coinsCount += 1; ---> Segunda versión extendida de acumular 1 sobre la variable
        
        coinsCount++;

        //Debug.Log(coinsCount);

        Vector2 vectorDirector = new Vector2(1,1);
        //Debug.Log(vectorDirector.magnitude * 5);

        vectorDirector.Normalize();
        //Debug.Log(vectorDirector);
        //Debug.Log(vectorDirector.magnitude * 5);
    }
}
```

**Cómo funciona:**
- `result` se sobrescribe en cada operación; hay que descomentar el `Debug.Log` correspondiente para ver cada resultado (con `numberA = 12` y `numberB = 3`: 15, 9, 36, 4 y 0).
- `playerNextStep += playerStep;` acumula un valor en cada frame (operación repetida); la línea comentada es la forma larga equivalente.
- `timeCount += Time.deltaTime;` es un **temporizador**: suma los segundos reales que pasan.
- `coinsCount++;` suma 1 por frame; los comentarios muestran las dos formas largas (`coinsCount = coinsCount + 1;` y `coinsCount += 1;`).
- Al final se adelanta un `Vector2`: `magnitude` (su longitud) y `Normalize()` (dejarlo con longitud 1 conservando la dirección).

#### `Condicionales.cs`
`if / else if / else` con un número de prueba y condiciones combinadas.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Condicionales : MonoBehaviour
{
    //Variables para probar condicionales
    public int testingNumber;

    public float numA;
    public float numB;
    public bool activatorB;
    public bool flagA;

    private void Update()
    {
        //Condición --> Si ("testingNumber" es 5) --> ejecutar código entre { }
        //  1- Utilzr el "if" para iniciar condición
        //  2- Añadir "( )" para indicar la condición
        //  3- Añadir "{ }" para crear la sección que ejecuta el código

        //Tipos de condicionales
        //  > --> Mayor a ... if (testingNumber > 5) { }
        //  <  --> Menor a ... if (testingNumber < 5) { }
        //  == --> Igual a ... if (testingNumber == 5) { }
        //  >= --> Mayor o igual a ... if (testingNumber >= 5) { }
        //  <= --> Menor o igual a ... if (testingNumber <= 5) { }
        //  != --> Diferente a ... if (testingNumber != 5) { }

        if (testingNumber == 5) // "Si esto cumple"
        {
            //Ejecuta solo si se cumple la condición
            Debug.Log("Primera condición");
        }
        else if (testingNumber == 8)
        {
            //Ejecuta solo si se cumple la condición
            Debug.Log("Segunda condición");
        }
        else if(testingNumber == 3)
        {
            //Ejecuta solo si se cumple la condición
            Debug.Log("Tercera condición");
        }
        else if (testingNumber == 0)
        {
            //Ejecuta solo si se cumple la condición
            Debug.Log("Cuarta condición");
        }
        else //"En cualquier otro caso"
        {
            Debug.Log("En cualquier otro caso");
        }

        //Continua el código con normalidad


        //Condición combinada
        //Utilizando AND "&&" --> Se deben cumplir todas las condiciones
        if(flagA == true && numA > 0 && numA < numB)
        {
            Debug.Log("La condición con AND se cumple");
        }

        //Utilizando OR "||" --> Se debe cumplir una de las condiciones 
        if (flagA || numA > 0 || numA < numB)
        {
            Debug.Log("Una de las condiciones con OR se cumple");
        }

        //El paréntesis "( )" permite un mayor control en la condición
        //  - Ayuda a estructurar la lógica del condicional
        if(flagA == true && (numA <=0 || activatorB == true))
        {
            Debug.Log("Cumple la condición compuesta");
        }
    }

}
```

**Cómo funciona:**
- La cadena `if / else if` comprueba `testingNumber` en orden y ejecuta **solo el primer bloque que se cumple**; si no se cumple ninguno, entra en el `else`. Después el código continúa con normalidad. Con el valor de la escena (`testingNumber = 0`) se escribe "Cuarta condición".
- AND: los tres requisitos (`flagA`, `numA > 0`, `numA < numB`) deben ser ciertos.
- OR: basta con uno. `flagA` equivale a `flagA == true`.
- Los paréntesis agrupan la lógica: `flagA == true && (numA <= 0 || activatorB == true)` exige `flagA` y, además, cualquiera de las dos condiciones de dentro.

#### `Funciones.cs`
Una función `void` y una función `float` con tres parámetros.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Funciones : MonoBehaviour
{
    public float numA;
    public float numB;

    private void Start()
    {
        //Se llama a la función
        //  - La función ejetuda todo el código que contiene entre "{ }"
        //  - Una vez termina, continúa
        MyFirstFunction();
    }

    private void Update()
    {
        //Ejecutar función "void"
        MyFirstFunction();

        //Ejecutar función de otro tipo "float" en este caso
        //Se utiliza igual que una variable pero con ()
        Debug.Log(CalculatorFunction(numA * 2, numB, 2.5f));

        CalculatorFunction(numA * 2, numB, 2.5f);
    }

    //Funciones de tipo void --> Es una función que simplemente ejecuta lo que hay dentro y no devuelve ningún valor
    private void MyFirstFunction()
    {
        Debug.Log("Estoy ejectuando mi primera función");
    }

    //Funciones de otro tipo (int, float, bool, Vector3...) siempre devuelven un valor
    //Utilizar "return" al final
    //Ejecutar función como si fuera una variable
    private float CalculatorFunction(float A, float B, float C)
    {
        float result = A * B / C;

        return result;
    }
}
```

**Cómo funciona:**
- `MyFirstFunction()` se llama una vez desde `Start` y luego en cada `Update`: al llegar a esa línea se ejecuta su contenido y después el programa continúa.
- `CalculatorFunction` crea una variable local `result`, que solo existe dentro de la función, y la devuelve con `return`. Por eso se puede escribir dentro de un `Debug.Log(...)` como si fuera una variable.
- Los argumentos pueden ser expresiones (`numA * 2`) o valores literales (`2.5f`). La última llamada calcula el valor y lo descarta, porque no se guarda en ninguna variable.

#### `LightController.cs`
Solución del **Ejercicio 6 (Juego de luces)**: tres luces que se encienden y apagan con un temporizador y cambian de color cada vez que se encienden.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LightController : MonoBehaviour
{
    public Light luzA;
    public Light luzB;
    public Light luzC;

    public float delayTime = 5f; 
    private float timer = 0f; 
    private bool lightState = false; 
    private int lightActiveCount = 0; 

    public Color colorA;
    public Color colorB;
    public Color colorC;

    private void Start()
    {
        TurnOnLight();
    }
    void Update()
    {
        SwitcherTimer(); 
    }

    private void SwitcherTimer()
    {
        timer += Time.deltaTime;

        if (timer > delayTime)
        {
            lightState =!lightState;

            if (lightState)
            {
                TurnOnLight();
                lightActiveCount++;
            }
            else
            {
                TurnOffLight();
            }

            timer = 0f;
        }
    }

    private void TurnOnLight()
    {
        luzA.enabled = true;
        luzB.enabled = true;
        luzC.enabled = true;

        ChangeColor();
    }

    // Función para apagar la luz
    private void TurnOffLight()
    {
        luzA.enabled = false;
        luzB.enabled = false;
        luzC.enabled = false;
    }

    private void ChangeColor()
    {
        //Change colors
        if (lightActiveCount % 3 == 0)
        {
            luzA.color = colorA;
            luzB.color = colorA;
            luzC.color = colorA;

        }
        else if (lightActiveCount % 3 == 1)
        {
            luzA.color = colorB;
            luzB.color = colorB;
            luzC.color = colorB;

        }
        else if (lightActiveCount % 3 == 2)
        {
            luzA.color = colorC;
            luzB.color = colorC;
            luzC.color = colorC;

        }
    }
}
```

**Cómo funciona:**
- `Start` enciende las luces (y les aplica el `colorA`, porque `lightActiveCount` vale 0).
- `Update` solo llama a `SwitcherTimer()`, que acumula tiempo con `timer += Time.deltaTime`. Cuando supera `delayTime` (0,1 s en la escena), invierte el estado con `lightState = !lightState`, enciende (y cuenta un encendido más con `lightActiveCount++`) o apaga, y **resetea el temporizador** a 0.
- `TurnOnLight()` / `TurnOffLight()` activan o desactivan el componente con `.enabled`.
- `ChangeColor()` usa el **operador módulo** para repetir un ciclo de tres colores: el resto de `lightActiveCount % 3` solo puede ser 0, 1 o 2, y cada valor aplica `colorA`, `colorB` o `colorC` a las tres luces.

> [!TIP] Alternativa (2024-25, `NewBehaviourScript.cs`)
> Versión del mismo ejercicio a medio terminar (no está en ninguna escena). Guarda el estado en `lightIsOn` y aplica el `bool` directamente al componente en lugar de escribir `true`/`false` en cada luz:
> ```csharp
> private void ChangeLightState()
> {
>     lightA.enabled = lightIsOn;
>     lightB.enabled = lightIsOn;
>     lightC.enabled = lightIsOn;
> }
> ```
> Su `ChangeColor()` solo implementa el caso `% 3 == 0`; los casos 1 y 2 quedan como comentarios.

### Cómo funciona
Al pulsar Play, cada objeto activo ejecuta sus scripts según el ciclo de frames: `Awake` → `Start` una vez (`HelloWorld`, `ExecutionOrder`, `DonkeyKongPlayer`, `Funciones`, `LightController`), y después, en bucle, `FixedUpdate` → `Update` → `LateUpdate`. Dentro de cada método las líneas se leen de arriba abajo, y cada llamada a una función ejecuta su contenido completo antes de pasar a la siguiente línea. Los temporizadores (`LightController`, `Operaciones`) acumulan `Time.deltaTime` en `Update` y comparan con un límite en un `if`.

## Ejemplos de otros años
Los scripts de inputs y GetComponent de estos mismos proyectos (`InputTesting`, `LaserSystem` y `LampSettings` de 2022-23; `InputsTest`, `Player` y `Enemy` de 2023-24; `InputsTesting`, `ComponentsTesting` y `SuperMarioWorld` de 2024-25) se documentan en el [tema 06](06-inputs-getcomponent.md).

### 2023-24: luces y un interruptor

#### `LightControlExample.cs` (2023-24)
Controla una luz desde el Inspector: encenderla con un `bool`, cambiar su color de forma suave y subir su intensidad con el tiempo. En la escena: `lampLight` = la luz de la lámpara, `switchLight = true`, `colorChangeSpeed = 0.01`, `intensityChangeSpeed = 0`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LightControlExample : MonoBehaviour
{
    public Light lampLight;

    public bool switchLight;

    public Color lightColor;
    public float colorChangeSpeed;

    private float lightIntensity;
    public float intensityChangeSpeed;

    //private float actualTime;

    private void Update()
    {
        //Acceder al gameObect de lampLight y activar o desactivar el game object
        //Deja de existir en la escena
        //lampLight.gameObject.SetActive(switchLight);

        //Apaga y enciende el componente de lampLight usando la bool swithcLight
        Debug.Log("El interruptor de la luz está en: " + switchLight);
        lampLight.enabled = switchLight;

        //lampLight.color = lightColor;

        //La estructura "Color" (como muchas otras) incluye funciones para facilitar la programación
        //En este caso permite cambiar un color A por un color B y suavizarlo con un tiempo
        //Color.Lerp(color A, color B, time);
        //Color.Lerp(actual color, color target, time);
        lampLight.color = Color.Lerp(lampLight.color, lightColor, Time.deltaTime * colorChangeSpeed);

        //actualTime += Time.deltaTime;
        //Debug.Log("El tiempo actual es de: " + actualTime);

        //lightIntensity = actualTime * intensityChangeSpeed;
        lightIntensity = lightIntensity + intensityChangeSpeed * Time.deltaTime;
        //lightIntensity += intensityChangeSpeed * Time.deltaTime;


        lampLight.intensity = lightIntensity;
    }
}
```

**Cómo funciona:** `lampLight.enabled = switchLight;` copia el `bool` en el componente (la línea comentada con `gameObject.SetActive` desactiva el objeto entero, que "deja de existir en la escena"). `Color.Lerp(lampLight.color, lightColor, Time.deltaTime * colorChangeSpeed)` acerca el color actual al color objetivo un poco cada frame. `lightIntensity = lightIntensity + intensityChangeSpeed * Time.deltaTime;` es una operación repetida que hace crecer la intensidad a un ritmo por segundo; la versión con `+=` aparece comentada.

#### `ConditionalTest.cs` (2023-24)
Interruptor que cambia de estado cada 2 segundos: gira la palanca, cambia el material de la bombilla, reproduce un sonido y enciende o apaga la luz (prefab **Bombilla**).

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class ConditionalTest : MonoBehaviour
{
    [Header("Switcher Settings")]
    public bool switchLight;
    private float switchTimer;

    [Header("Switcher Object")]
    public Transform switcherAxis;
    public AudioSource switchSound;


    [Header("Light Object")]
    public Light bulblight;

    [Header("Material Settings")]
    public MeshRenderer bulbMesh;
    public Material lightOnMaterial;
    public Material lightOffMaterial;


    private void Start()
    {
        switchLight = false;

        SwitcherController();
    }

    private void Update()
    {
        //Inputs
        switchTimer += Time.deltaTime;

        if (switchTimer > 2)
        {
            switchLight = !switchLight;
            SwitcherController();

            switchTimer = 0;
        }
    }

    private void SwitcherController()
    {

        if (switchLight)
        {
            bulbMesh.material = lightOnMaterial;
            switcherAxis.eulerAngles = new Vector3(90, 0, 0);
        }
        else
        {
            bulbMesh.material = lightOffMaterial;
            switcherAxis.eulerAngles = new Vector3(0, 0, 0);
        }

        switchSound.Play();
        bulblight.enabled = switchLight;
    }
}
```

**Cómo funciona:** el temporizador de `Update` invierte `switchLight` cada 2 s y llama a `SwitcherController()`. Ahí un `if / else` decide el material (`lightOnMaterial` / `lightOffMaterial`) y la rotación de la palanca (`eulerAngles` 90° o 0°). Las dos últimas líneas se ejecutan en ambos casos: suena el `AudioSource` y la luz copia el estado. `[Header("...")]` agrupa las variables en el Inspector con un título. En la escena las referencias están vacías (`none`), así que hay que asignarlas para que funcione.

### 2022-23: frutería, calculadora, policía y lámpara

#### `GestionFruteria.cs` (2022-23)
Solución del ejercicio **Gestión de frutería** de la presentación de funciones.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class GestionFruteria : MonoBehaviour
{
    //Frutas
    public int manzanas = 8;
    public int peras = 16;
    public int platanos = 18;
    //Frutas Podridas
    public int manzanasPodridas = 2;
    public int perasPodridas = 5;
    public int platanosPodridos = 3;

    //Total fruteria
    private int frutasDisponibles;

    //Precio por fruta
    public float precioPorFruta;


    private void Start()
    {
        //Deberán encontrar el orden adecuado de ejecución
        CartelFruteria();
        TotalDeFrutasParaVender();
        GananciasTotales(frutasDisponibles, precioPorFruta);
    }

    //Primera función solo va a ejecutar algo
    private void CartelFruteria()
    {
        Debug.Log("Bienvenidos a la frutería de Magranas");
    }
    //Segunda función acumula varias variables en una nueva
    private void TotalDeFrutasParaVender()
    {
        int totalFrutas = manzanas + peras + platanos;
        int totalFrutasPodridas = manzanasPodridas + perasPodridas + platanosPodridos;

        frutasDisponibles = totalFrutas - totalFrutasPodridas;

        Debug.Log("Para vender tenemos un total de frutas de " + frutasDisponibles
            + " y solamente unas perdidas de " + totalFrutasPodridas + " frutas");
    }
    //Introduciendo parámetros
    private void GananciasTotales(int cantidadFrutas, float precio)
    {
        float gananciasTotales = cantidadFrutas * precio;

        Debug.Log("Las ganancias totales serian de " + gananciasTotales);
    }
}
```

**Cómo funciona:** `Start` llama a las tres funciones en un orden concreto, y el comentario avisa de que hay que encontrar ese orden: `TotalDeFrutasParaVender()` debe ejecutarse antes que `GananciasTotales(...)` porque es la que rellena `frutasDisponibles` (con los valores por defecto, 42 − 10 = 32). `totalFrutas` y `totalFrutasPodridas` son variables locales; `cantidadFrutas` y `precio` son parámetros que reciben `frutasDisponibles` y `precioPorFruta`.

#### `Calculator.cs` (2022-23)
Solución del ejercicio de operaciones ("con funciones de dos parámetros A y B, dibuja en consola la suma, resta, multiplicación, división y módulo") y repaso de todas las condiciones.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Calculator : MonoBehaviour
{
    public float numeroA;
    public float numeroB; 

    public float variableA;
    public float variableB;

    public bool booleana;

    private void Start()
    {
        Suma(numeroA, numeroB);
        Resta(numeroA, numeroB);
        Multiplicación(numeroA, numeroB);
        División(numeroA, numeroB);
        OperadorModulo(numeroA, numeroB);
    }
    private void Suma(float a, float b)
    {
        float result = a + b;
        Debug.Log("La suma es igual a " + result);
    }
    private void Resta(float a, float b)
    {
        float result = a - b;
        Debug.Log("La resta es igual a " + result);
    }
    private void Multiplicación(float a, float b)
    {
        float result = a * b;
        Debug.Log("La multiplicación es igual a " + result);
    }
    private void División(float a, float b)
    {
        float result = a / b;
        Debug.Log("La división es igual a " + result);
    }
    private void OperadorModulo(float a, float b)
    {
        float result = a % b;
        Debug.Log("El operador módulo es igual a " + result);
    }


    private void MyConditions()
    {
        //Mayor y mayor igual
        if (variableA > variableB) { }
        if (variableA >= variableB) { }

        //Menor y menor igual
        if (variableA < variableB) { }
        if (variableA <= variableB) { }

        //Igual y diferente
        if (variableA == variableB) { }
        if (variableA != variableB) { }

        //Booleanas
        if (booleana == true) { }
        if (booleana) { }

        if (booleana == false) { }
        //usando NOT
        if (!booleana) { }

        //AND
        if (variableA > variableB && booleana == true) { }
        if (variableA == variableB && booleana == false) { }
        //OR
        if (variableA > variableB || booleana == true) { }
        if (variableA == variableB || booleana == false) { }

    }
}
```

**Cómo funciona:** cada operación es una función `void` con dos parámetros `float` y una variable local `result`. `MyConditions()` no se llama nunca: es una chuleta de la sintaxis de comparadores, booleanas, NOT, AND y OR (la misma captura que cierra la presentación de condicionales).

> [!TIP] Alternativa (repaso 2022-23)
> El repaso propone después "convertir las funciones en un tipo float y hacer un `Debug.Log()` con todas ellas", es decir, devolver `result` con `return` en lugar de escribirlo dentro de la función, como hace `CalculatorFunction` en `Funciones.cs`.

#### `DriverData.cs` y `CopDebugger.cs` (2022-23)
Solución del **Ejercicio Policía**: el policía ejecuta la función pública del conductor para obtener sus datos.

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

**Cómo funciona:** `CopDebugger` declara una referencia de tipo `DriverData` (el script del conductor), que se asigna arrastrando el conductor al Inspector. En `Start`, `driver.EntregarDatos();` accede con el punto a la función **pública** del otro script y la ejecuta. Si `EntregarDatos` fuera `private`, el policía no podría llamarla.

#### `LampController.cs` (2022-23)
Solución de **Crear una luz intermitente**.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LampController : MonoBehaviour
{
    public Light lampLight;

    public Color lampColor;
    public float lampIntensity;

    public float swithcTime;
    private float actualTime;


    private void Update()
    {
        actualTime += Time.deltaTime;

        lampLight.color = lampColor;
        lampLight.intensity = lampIntensity;

        if(actualTime > swithcTime)
        {
            if (lampLight.enabled == true)
            {
                lampLight.enabled = false;
            }
            else
            {
                lampLight.enabled = true;
            }

            actualTime = 0;
        }
    }
}
```

**Cómo funciona:** aplica en cada frame el color y la intensidad del Inspector al componente. Acumula tiempo y, cuando `actualTime` supera `swithcTime`, un segundo condicional mira si la luz está encendida para apagarla, o al revés, y resetea el tiempo a 0. Es la misma lógica que `LightController.cs` con una sola luz y sin `bool` propio.

#### `Rocket.cs` (2022-23)
Un cohete que sube mientras `activateSpeed` está activo y cae hasta el suelo cuando no.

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

**Cómo funciona:** un `if / else` elige la velocidad: `speedUp` si está activado y, si no, un `if` anidado escrito en una sola línea (sin llaves) aplica `speedDown` mientras `y > 0` o la deja en 0. La última línea mueve el objeto con `Vector3.up * speed * Time.deltaTime`, una velocidad en unidades por segundo e independiente de los FPS. Para que caiga, `speedDown` debe ser negativo en el Inspector.

### 2021-22: combate por turnos aleatorios (`U3_Abstraccion`)
Escena 2D: **Player** (`Player`, `playerLife = 100`, `playerDamage = 10`, `minMult = 1`, `maxMult = 3`; hijo con SpriteRenderer), **Enemy** (`Enemy`, mismos valores), **FightController** (`FightController`, `minTime = 0.5`, `maxTime = 2`) y **Terreno** (SpriteRenderer).

#### `FightController.cs` (2021-22)
Decide cuándo ataca cada luchador usando dos temporizadores con tiempos aleatorios.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class FightController : MonoBehaviour
{
    // Get class
    public Player player;
    public Enemy enemy;

    // Cool Down Time
    private float playerCoolDownTime;
    private float enemyCoolDownTime;

    // Attack Time
    private float playerAttackTime;
    private float enemyAttackTime;

    // Set random value
    public float minTime, maxTime;

    private void Awake()
    {
        player = FindObjectOfType<Player>();
        enemy = FindObjectOfType<Enemy>();
    }
    private void Start()
    {
        playerAttackTime = Random.Range(minTime, maxTime);
        enemyAttackTime = Random.Range(minTime, maxTime);
    }
    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.Escape))
        {
            Application.Quit();
        }

        if (player != null) PlayerAttack();
        if(enemy!=null) EnemyAttack();
    }

    private void PlayerAttack()
    {
        playerCoolDownTime += Time.deltaTime;

        if(playerCoolDownTime >= playerAttackTime && enemy != null)
        {
            player.Attack(enemy);
            
            playerAttackTime = Random.Range(minTime, maxTime);
            playerCoolDownTime = 0;
        }
    }
    private void EnemyAttack()
    {
        enemyCoolDownTime += Time.deltaTime;

        if (enemyCoolDownTime >= enemyAttackTime && player != null)
        {
            enemy.Attack(player);
            enemyAttackTime = Random.Range(minTime, maxTime);
            enemyCoolDownTime = 0;
        }
    }
}
```

#### `Player.cs` (2021-22)
`Enemy.cs` es idéntico cambiando `Player` por `Enemy`, `playerLife`/`playerDamage` por `enemyLife`/`enemyDamage` y `Vector3.right` por `Vector3.left`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Player : MonoBehaviour
{
    // Get Component
    public SpriteRenderer playerSprite;
    // Player life and damage
    public int playerLife = 100;
    public int playerDamage = 10;
    // Damage multiplier
    public int minMult, maxMult;

    private void Awake()
    {
        playerSprite = GetComponentInChildren<SpriteRenderer>();
    }

    public void Attack(Enemy enemy)
    {
        // Set a random value
        int totalDamage = Random.Range(minMult, maxMult) * playerDamage;
        // Damage
        enemy.Damage(totalDamage);
        // Push
        enemy.transform.position += Vector3.right;
    }
    public void Damage(int damage)
    {
        // Get hit
        playerLife -= damage;
        // Change Color
        playerSprite.color = Color.red;
        // Return to default color
        Invoke("SetDefault", 0.1f);

        // Die
        if (playerLife <= 0)
        {
            Destroy(gameObject);
        }
    }
    private void SetDefault()
    {
        playerSprite.color = Color.white;
        transform.position += Vector3.right;
    }
}
```

**Cómo funciona:**
- `FightController` guarda referencias a los dos scripts (las busca en `Awake` con `FindObjectOfType`, ver [tema 06](06-inputs-getcomponent.md)) y en `Start` sortea el primer tiempo de ataque de cada uno con `Random.Range(minTime, maxTime)`.
- En `Update` solo llama a `PlayerAttack()` / `EnemyAttack()` si el luchador sigue existiendo (`!= null`). Cada función acumula su propio `CoolDownTime` y, cuando llega al tiempo sorteado (y el rival existe), ejecuta `player.Attack(enemy)`, sortea un nuevo tiempo y resetea el contador.
- `Attack(Enemy enemy)` recibe **un script como parámetro**: calcula un daño aleatorio (`Random.Range(minMult, maxMult) * playerDamage`), llama a la función pública `enemy.Damage(totalDamage)` y empuja al rival con su `transform`.
- `Damage(int damage)` resta vida con `-=`, tiñe el sprite de rojo, programa `SetDefault` 0,1 s después con `Invoke` y destruye el objeto si la vida llega a 0 o menos.
- `Escape` cierra la aplicación con `Application.Quit()`.

#### `PlayerMovement.cs` (2021-22, `U3_Vectores&Tiempo`)
Mueve un sprite 2D en ocho direcciones (`speed = 15` en la escena). Los inputs se explican en el [tema 06](06-inputs-getcomponent.md); aquí interesan las funciones y el `Time.deltaTime`.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerMovement : MonoBehaviour
{
    // Velocidad
    public float speed = 2f;

    // Guardamos los inputs en estas variable
    private float xAxis, yAxis;


    void Update()
    {
        GetInput();
        PlayerMove();
    }

    // Obtenemos los inputs y las asignamos a la variable que corresponde
    private void GetInput()
    {
        xAxis = Input.GetAxisRaw("Horizontal"); // -1, 0 y 1 en el eje X
        yAxis = Input.GetAxisRaw("Vertical"); // -1, 0 y 1 en el eje Y
    }

    // Aplicamos el movimiento
    private void PlayerMove()
    {
        transform.position += new Vector3(xAxis, yAxis) * speed * Time.deltaTime;
        // DeltaTime: Ofrece un cálculo más real o exacto del tiempo que el uso de los frames (que varia constantemente)
        // posicion del gameobject += (dirección que obtenemos en X e Y con xAxis e yAxis) * velocidad * tiempo(deltaTime)
        // += (incremento)
    }
}
```

**Cómo funciona:** `Update` solo ordena dos funciones: primero leer los inputs y después mover. `new Vector3(xAxis, yAxis)` es la dirección, que se multiplica por la velocidad y por `Time.deltaTime` y se suma a la posición con `+=` (incremento).

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Script | Clase de C# que hereda de `MonoBehaviour` y se añade a un GameObject como un componente más |
| PascalCase / camelCase | Convenciones de nombres: clases y funciones (`PlayerController`) / variables (`playerSpeed`) |
| Ciclo de frames | Métodos que Unity llama automáticamente: `Awake`, `Start` (una vez), `FixedUpdate`, `Update`, `LateUpdate` (cada frame) |
| `Update` / `FixedUpdate` | Una vez por frame, según los FPS (lógica general) / a intervalos fijos, 50 por segundo por defecto (física) |
| `Time.deltaTime` | Tiempo transcurrido desde el último frame; hace que los cálculos no dependan de los FPS |
| `Debug.Log()` / `print()` | Escriben en la consola de Unity |
| `public` / `private` | Encapsulamiento: visible en el Inspector y desde otros scripts / solo dentro del script |
| `int`, `float`, `char`, `string`, `bool` | Tipos básicos: entero, decimal (`f`), carácter (`' '`), texto (`" "`), verdadero/falso |
| Referencia | Variable cuyo tipo es una clase (componente o script) o una estructura (`Vector3`, `Color`); se accede a sus miembros con `.` |
| `+=`, `++` | Operación repetida sobre la misma variable / incremento de 1 en 1 |
| `%` | Módulo: resto de una división; útil para ciclos (`count % 3`) |
| Temporizador | Variable que acumula `Time.deltaTime`, se compara con un límite y se resetea |
| `if / else if / else` | Ejecuta el primer bloque cuya condición se cumple, o el `else` |
| `&&`, `\|\|`, `!` | AND, OR y NOT |
| Función `void` / con retorno | Solo ejecuta / devuelve un valor con `return` |
| Funciones de Unity / de usuario / de sistema | Predefinidas por el motor (`Start`) / creadas por el programador / de bibliotecas externas (`Mathf.Abs()`, `Debug.Log()`) |
| Parámetro | Variable declarada en el paréntesis de la función que recibe su valor al llamarla |

## Errores comunes
Recogidos de las presentaciones:
- Repetir nombres de scripts, variables o funciones: "crea conflictos". Un script nunca puede repetir nombre en el mismo proyecto.
- Olvidar el `;` al final de la línea o las `{ }` de una función.
- Escribir un decimal sin la `f` (`0.8` en lugar de `0.8f`).
- No añadir el script a un GameObject: el script lo ejecuta el objeto, así que sin él no ocurre nada.
- Operar con variables de tipos distintos.
- Hacer cálculos por frame sin `Time.deltaTime`: el resultado cambia según el ordenador (ver `TestFrames.cs`).
- Llamar a una función de otro script que no es `public`, o no asignar su referencia en el Inspector.

## Ejercicios
**Presentaciones 2023-24 / 2024-25**
- **Ejercicio 4, Dibujar en consola**: escribir `Start()` y `Update()` (en 2023-24, los cinco métodos) con un `Debug.Log("Nombre de la función")` y observar el orden; añadir `Debug.Log("Update" + Time.deltaTime)` (2023-24: primero en `FixedUpdate` y luego en `Update`) y comparar; en `Start`, crear 5 `Debug.Log()` con nombres de personas, cambiar el orden y explicar por qué es importante el orden de ejecución. Las respuestas se escriben como comentarios en el código. Solución: `ExecutionOrder.cs`.
- **Ejercicio 5, Creación de ficha**: crear un personaje con figuras básicas y un script `CharacterInfo` con al menos 6 variables (nombre, edad, carnet de conducir…) y mostrarlas en un solo `Debug`. Después crear dos personajes más con el mismo script y otros valores en el Inspector, y obtener un `Debug` distinto por personaje sin tocar el script. Ejemplo parecido: `DonkeyKongPlayer.cs`.
- **Ejercicio 6, Juego de luces**: script `LightSystemController` con una referencia a cada una de las 3 luces y una variable `Color` para cada una; cambiar los colores en `Update`; añadir un `bool` por luz para encenderlas y apagarlas con `.enabled` o `.SetActive()`. Solución ampliada con temporizador: `LightController.cs`.
- **Ejercicio 7, Frutería** (numerado 5 en una diapositiva de 2024-25): 3 variables de fruta y su total; 3 precios e ingresos totales; 3 variables de fruta en mal estado, su total y las pérdidas; mostrar todo con `Debug.Log()`.

**Presentaciones 2022-23**
- Variables: ficha de personaje con una cápsula (y un segundo personaje); frutería con 4 frutas y `frutasPodridas`; lámpara con variables de intensidad y color aplicadas a su `Light`.
- Operaciones: funciones con dos parámetros A y B que dibujen la suma, resta, multiplicación, división y módulo → `Calculator.cs`.
- Condicionales: **gestión de dinero** (ganancias y gastos: ahorra, llega justo o debe dinero); **interruptor de un solo uso** (un contador y un máximo; al llegar apaga una luz con `.enabled`), repetido con `Time.deltaTime`; **luz intermitente** → `LampController.cs`; **semáforo** con temporizador (escena `Scene VI - TraficLights`, con luces Red, Yellow y Green y sin script en el proyecto).
- Funciones: **gestión de frutería** → `GestionFruteria.cs`; **policía y conductor** → `DriverData.cs` / `CopDebugger.cs`.
- Repaso ("Ejercicios Programación"): preparar objetos con un empty como pivote (el padre solo con Transform) y guardarlos como prefab; repetir los ejercicios del ciclo de frames; mover dos objetos con `obj.transform.position = obj.transform.position + Vector3.Forward * speed`, uno en `Update` y otro en `FixedUpdate`, y repetirlo con `Time.deltaTime`; leer y cambiar variables con `Debug.Log()`; obtener y cambiar la posición de un `Transform` con un `Vector3`, hacer que un objeto siga a un target y mover el target con dirección y velocidad; cambiar intensidad y color de un `Light`; usar `GetComponentInChildren`; ordenar el Inspector con los atributos `[Header("Group name")]` (título) y `Range [number, number]` (slider entre los dos valores); pasar el código de los métodos de Unity a funciones propias; funciones de operaciones `void` y luego `float`; un `LightSystem` que llama a la función pública de varios `LampLight` pasando intensidad y color por parámetro.
