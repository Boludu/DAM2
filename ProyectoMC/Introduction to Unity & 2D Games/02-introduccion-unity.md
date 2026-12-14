# 02 · Introducción a Unity (el editor)

> **Fuentes:** presentaciones `U01_Introducción a Unity/2025-26_Unidad 1_ IntroUnity.pptx`, `U01_Introducción a Unity/2025-26_Unidad 1 - Introducción a Unity.pptx` (= `2023-24_Unidad 1 - Introducción a Unity.pptx`), `U01_Introducción a Unity/2022-23_Unidad 1 - Introducción a Unity.pptx`, `U03_Programación/2021-22_Unidad 3_InterfazUnity_Componentes.pdf` (parte «Interfaz de Unity») · guion del profesor `U01_Introducción a Unity/2025-26_U01_Introducción a Unity.docx` · proyectos `U01_Introducción a Unity/2022-23_U1_IntroUnity`, `2023-24_U1_IntroUnity`, `2024-25_U1_IntroUnity`, `2024-25_E123 - Intro Unity`, `2024-25_E123 - Intro Unity/E4_CarMovement`, `2025-26_U1_IntroUnity`, `U03_Programación/2021-22_Programación/U3_IntroUnity` · Unity 2020.3 – 2022.3.62f2
> **Versiones:** base 2025-26 «IntroUnity» (la presentación más completa: 63 diapositivas, añade creación de proyectos, organización de carpetas y prefabs en detalle) · añadido de 2023-24/2025-26 «Unidad 1» (idénticas entre sí): ejercicios 2 y 3 (farolas y ciudad) · 2022-23: detalles de Game, Console, Project Settings y Build Settings · 2021-22: volar por la escena, iconos/tags/layers en el Inspector, ventanas extra y los primeros scripts del proyecto `U3_IntroUnity` · 2024-25: sin presentación; proyectos de ejercicios (`MyScript`, `E4_CarMovement`)
> **Anterior:** [01 · Introducción a los videojuegos](01-introduccion-videojuegos.md) · **Siguiente:** [03 · Componentes de Unity](03-componentes-unity.md)

## Objetivos
- Crear un proyecto desde Unity Hub, saber qué carpetas importan y añadir proyectos existentes.
- Organizar el proyecto en carpetas con nombres correctos.
- Reconocer y usar los paneles del editor: Project, Hierarchy, Scene, Inspector, Game y Console.
- Moverse por la ventana Scene y transformar objetos con las herramientas y sus atajos.
- Construir objetos con una jerarquía padre-hijo correcta y guardarlos como prefabs.
- Usar los menús Project Settings, Build Settings, Package Manager y Export/Import Package.

## Teoría

### Unity Hub e instalación
Según el guion del profesor (2025-26), la unidad empieza explicando qué es Unity, para qué se usa y qué juegos se han hecho con él, y presentando la descarga de **Unity Hub**:
- El Hub es solo un *launcher*: lo que hay que instalar es una **versión del editor**. Se puede actualizar, pero no es recomendable hacerlo en mitad de un proyecto. Usar siempre versiones **LTS** (*long term support*).
- En la instalación se marca **Visual Studio Community** (se conecta directamente con Unity; después hay que añadirle la extensión de Unity), los módulos de *build* para las plataformas de destino (Linux, Windows, Mac, Web… se pueden añadir después) y la documentación.
- El Hub tiene tres secciones: instalaciones (y ajustes/licencia), **plantillas** (*presets*) y creación del proyecto.

### Creación y gestión de proyectos
- **Proyecto base (plantilla):** permite elegir distintas bases para empezar. Unity parte siempre de una base 3D; la plantilla instala los paquetes necesarios para 2D, mejor render, mejor iluminación… En el curso 2022-23 se usó la plantilla 2D. Se puede cambiar después, pero habrá que ajustar los assets ya integrados, así que conviene decidir bien el tipo de proyecto antes de crearlo.
- Se asigna un **nombre** y una **ubicación**: Unity crea una carpeta del proyecto en esa ruta.
- Dentro, las carpetas más importantes son **Assets**, **Packages** y **ProjectSettings**. El guion explica por qué: al mover un proyecto entre discos, USB u ordenadores, el trabajo propio está en esas tres carpetas; el resto (más de 20 000 archivos internos) lo regenera Unity.
- Para abrir un proyecto que no se creó desde el Hub: **Add** (versiones nuevas) o **Locate**, y seleccionar la **carpeta principal** del proyecto.

### Organización de carpetas
- Las carpetas se pueden crear en el explorador o en Unity.
- Se agrupan los archivos **por tipo** o **por uso**. Ejemplo de la diapositiva: `Animations`, `Art`, `Audio`, `Prefabs`, `Scenes`, `Scripts`, `Settings`, `Shaders`.
- Nomenclatura (guion 2025-26): **PascalCase** y en **inglés**, para evitar espacios, acentos y símbolos que no todos los sistemas reconocen y acostumbrarse a proyectos internacionales.
- Estructura inicial recomendada por el guion: **Art** (imágenes, sprites, animaciones, interfaz, texturas, materiales, modelos 3D, cada tipo en su subcarpeta), **Prefabs**, **Scripts** (también con subcarpetas) y **Scenes**.

### Interfaz y layout

![Interfaz de Unity: Hierarchy (rojo), Scene (azul), Inspector (naranja), Project/Console (morado) y Game (verde)](img/02/interfaz-unity.png)

La diapositiva marca en colores las zonas del editor: **Hierarchy** arriba a la izquierda, **Scene** en el centro, **Inspector** a la derecha, **Project/Console** abajo a la izquierda y **Game** abajo en el centro.
- Todas las ventanas se pueden **mover y ocultar**, y Unity ofrece **espacios de trabajo predefinidos** (layouts).
- Todas las ventanas se pueden activar desde el menú **Window**, que agrupa ventanas dedicadas a distintas funciones.
- Ventanas «extra» que se verán más adelante (curso 2021-22): **Animator**, **Animation**, **Lighting** (skybox, niebla…), **Navigation** (agentes de NavMesh) y el editor de **Shader Graph**.

![Ventanas extra: Animator, Animation, Lighting, Navigation y Shader Graph](img/02/ventanas-extra.png)

### Project
- Muestra **todos los archivos del proyecto**; es la carpeta que Unity genera en el ordenador. Click derecho → **Show in Explorer** abre la carpeta.
- Permite **crear carpetas** (y hay que mantenerlas totalmente organizadas) y **crear assets** de cualquier tipo: materiales, animaciones, controladores, shaders, scripts… Crear los scripts desde la carpeta ayuda a tenerlos ordenados.
- Formas de **importar** archivos: abriendo la carpeta en el explorador de Windows, arrastrándolos a Unity o con la opción de importar.

### Hierarchy
- Contiene los objetos que aparecen en la escena, llamados **GameObjects**, que pueden tener distintos comportamientos o funciones. Pueden ser instancias de assets como modelos 3D o prefabs (2022-23).
- Desde aquí se crean objetos: 3D básicos, efectos, sonido, terreno, luces e interfaz.
- **Parenting:** arrastrar un objeto dentro de otro lo agrupa jerárquicamente; los hijos **heredan la posición, la rotación y la escala del padre**.
- **Mantener el orden:** nombrar bien los objetos, usar **GameObjects vacíos como separadores** y agrupar los objetos estáticos.
- A la izquierda de cada objeto se puede **ocultarlo en la ventana Scene** o **bloquear su selección**.

### Scene
Ventana donde se integran y modifican todos los elementos del entorno del juego.

| Acción | Control |
| --- | --- |
| Herramienta de navegación | Q |
| Mover la vista | Alt + clic central |
| Orbitar | Alt + clic izquierdo |
| Zoom | Alt + clic derecho |
| Volar por la escena (2021-22) | Clic derecho + WASD |
| Mover | W |
| Rotar | E |
| Escalar | R |
| Transformar (Rect) | T |
| Todo en uno | Y |
| Enfocar el objeto seleccionado | F |

Las herramientas permiten modificar el objeto según un eje, un plano o libremente. Además:
- **Pivot / Center:** dónde se sitúa la herramienta para mover, rotar o escalar: en el pivote del objeto o en el centro de la selección.
- **Global / Local:** orientación de los ejes: los del mundo (Global) o los del objeto seleccionado (Local).
- **Cuadrícula y snapping:** se configura la cuadrícula (en el plano deseado), su tamaño y cuánto se mueve el objeto en cada paso; se activa la cuadrícula y/o el *snapping*. Solo funciona en modo **Global**.
- **Opciones de visualización:** tipos de renderizado, vista 2D, encender/apagar luces y sonidos, skybox y efectos, ver u ocultar objetos ocultos, configurar la cámara de la escena y los Gizmos.

### Inspector
Muestra las propiedades, preferencias y ajustes del **objeto o asset seleccionado** (objetos de la escena, assets importados, materiales, Project Settings…).
- **Objeto de la escena:** nombre, layers, tags… y sus **componentes**, que determinan su comportamiento (físicas, sonido, animaciones, iluminación, cámara…). Los **scripts** añaden comportamiento programado por el usuario. **Add Component** añade un componente o script.
- **Asset del proyecto:** configura cómo usa o lee Unity ese archivo.
- **Tags y Layers** se asignan desde el Inspector; su uso está orientado al renderizado o a las físicas (2022-23). También se puede asignar un **icono** al GameObject para localizarlo mejor en la escena (2021-22).

![Icono del GameObject, lista de tags, lista de layers y el panel Tags & Layers](img/02/inspector-icono-tags-layers.png)

En la imagen (2021-22): el selector de iconos, los tags por defecto (`Untagged`, `Respawn`, `Finish`, `EditorOnly`, `MainCamera`, `Player`, `GameController`) con **Add Tag…**, las layers (`Default`, `TransparentFX`, `Ignore Raycast`, `Water`, `UI` y una de usuario `Ground` en la 8) con **Add Layer…**.

### Game
- Es un **render desde la cámara**: lo que verá el jugador. Ejecuta la escena; el **Play Mode** permite ver el juego en tiempo real.
- **Los cambios hechos en Play Mode son temporales.**
- Barra de la ventana (2022-23): **Game/Simulator** (tipo de vista), **Display** (cámara), **resolución**, **escala**, **Maximize on Play**, **Stats** (información técnica) y **Gizmos**.
- **Elegir la resolución deseada desde el principio:** la diapositiva lo ilustra con una tabla de resoluciones (1920×1080, 1280×720, 800×600…) sobre la vista.

### Console
- Informa de **errores y avisos**. Es general: aparecen también los del propio Unity, siempre con una descripción para localizar el error en el código.
- Sirve para ver los valores que toman los parámetros y buscar incidencias, pero **hay que programar** qué se quiere pintar en consola (`Debug.Log`, ver `MyScript` más abajo).
- Barra: **Clear** limpia la consola; **Collapse** agrupa los errores repetidos.

### Menús importantes
| Menú | Ruta | Para qué |
| --- | --- | --- |
| Project Settings | Edit > Project Settings | Configura todos los aspectos del proyecto. Lo más relevante al empezar: información del juego (resolución, título, icono) y los inputs (**Input Manager**). Más complejos: gráficos y rendimiento, configuración del programa, servicios (publicidad, guardado en nube), físicas y tiempo. |
| Build Settings | File > Build Settings | Exporta el proyecto como programa o aplicación (juego final). Hay que configurar las escenas que se procesarán y la plataforma de destino (el módulo se instala desde Unity Hub). |
| Package Manager | Window > Package Manager | Librería de extensiones propias de Unity y de assets y proyectos de la comunidad; útil para prototipar y aprender. Conecta con la **Unity Asset Store**: los assets adquiridos quedan vinculados a la cuenta o licencia. |
| Export Package | Assets > Export Package | Exporta carpetas o archivos seleccionados (normalmente la carpeta Assets) a un `.unitypackage`. |
| Import Package | Assets > Import Package > Custom Package | Importa un `.unitypackage` (también arrastrándolo a Unity). |

**Export Package**, paso a paso:
1. Seleccionar las carpetas o archivos del proyecto a exportar.
2. Assets > Export Package (también en el menú contextual de los assets).
3. Aparece una ventana con lo que se va a exportar. **Si un archivo usa otros assets, los incluye**: un prefab arrastra sus modelos, materiales, texturas, scripts…
4. Seleccionar lo que se quiere exportar, revisar que se exporta lo deseado, confirmar y elegir dónde se guarda.

**Import Package:** seleccionar el package, marcar los elementos a importar; **los elementos repetidos se ignoran**.

### Construcción de objetos
Regla del curso para montar cualquier objeto:
- **Objeto principal (pivote):** un **GameObject vacío como padre**. Contiene las funciones principales: físicas, movimiento, colisión, scripts…
- **Objetos secundarios:** hijos del principal, **heredan sus transformaciones** y contienen funciones secundarias: sonido, partículas, mesh…
- **Objeto secundario compuesto:** funciona como objeto principal dentro de la jerarquía y agrupa otros objetos (por ejemplo, toda la geometría).
- **El objeto principal debe tener el Transform en «reset»** (Position 0,0,0 · Rotation 0,0,0 · Scale 1,1,1):
  - la **posición** es el valor que se permite modificar;
  - la **rotación** se modifica en los hijos;
  - la **escala** del objeto principal **está prohibido modificarla**.

```mermaid
flowchart TD
    A["Arbol — objeto principal<br/>(vacío, Transform en reset, scripts y físicas)"] --> B["Arbol_obj — objeto construido<br/>(en el futuro, modelo 3D de Maya)"]
    B --> C["tronco — geometría (cubo modificado)"]
    B --> D["hojas — geometría (cubo modificado)"]
```

![Ejemplo de jerarquía del árbol en Hierarchy, Scene e Inspector](img/02/construccion-arbol.png)

La diapositiva muestra que `Arbol_obj` puede tener su propio Transform, mientras que el padre `Arbol` (ya prefab) tiene Position y Rotation a 0 y Scale a 1. Otra diapositiva usa capturas de un juego con personajes deformados como ejemplo de lo que pasa cuando un objeto no está bien construido.

![Ejemplo de objetos mal construidos en un juego comercial](img/02/construccion-mal-hecha.png)

### Prefabs
- Archivo que **guarda la configuración del objeto construido** (con todas sus propiedades y componentes).
- **Modificar el prefab modifica todas sus instancias de la escena a la vez** (por ejemplo, un cambio de material se aplica a todas).
- **Crear:** arrastrar el objeto de la escena a una carpeta del Project.
- **Editar:** doble clic sobre el archivo abre el prefab para configurarlo directamente.
- El guion 2025-26 anuncia también *prefabs variantes y anidados*, pero solo como título, sin contenido.

## Ejemplo práctico: ciudad con prefabs

Los proyectos 2022-23, 2023-24, 2024-25 (`E123 - Intro Unity`) y 2025-26 son el mismo material de trabajo: una carpeta `Assets/Prefabs/City` con modelos de ciudad ya convertidos en prefabs y escenas vacías para los ejercicios. No tienen scripts.

### Objetos de la escena
- **City prefabs** (`Assets/Prefabs/City`): edificios, casas, tienda, gasolinera, banco, papelera, máquina de refrescos, árboles, coche y tramos de carretera. Cada uno es un padre vacío con el modelo (MeshFilter + MeshRenderer + MeshCollider o BoxCollider) como hijo; p. ej. `Building_I_1_prefab` → `Building_I_1` → `Fire_escape_leader`.
- **Road** (prefab): agrupa `Road_00` a `Road_03`; la escena de prefabs coloca cuatro instancias bajo un objeto `Road`.
- **StreetLight** (prefab, solución 2023-24): `StreetLight` → `StreetLight_obj` (tres Cube con BoxCollider) + `Spot Light` (Light). Escena `Scene II - Prefab` con diez instancias.
- **Árbol** (prefab, solución 2023-24): `Árbol` → `Arbol_obj` (cinco Sphere + un Cylinder). En 2024-25, `Arbol.prefab` lleva además un **Rigidbody** en el padre, y la escena `E1 - Objetos` lo instancia más de 200 veces junto a un `Muñeco` hecho con tres esferas.
- **Directional Light** y **Main Camera** en todas las escenas.

Esta estructura aplica la regla de construcción: el padre hace de pivote y los hijos llevan la geometría y la luz.

## Scripts

> [!NOTE]
> El tema del editor apenas tiene código. Los scripts que siguen están en los proyectos asignados a este tema, pero son primeros contactos con la programación: la teoría de variables, operadores, condicionales, inputs y `GetComponent` está en los temas [05 · Programación básica](05-programacion-basica.md) y [06 · Inputs y GetComponent](06-inputs-getcomponent.md).

### `MyScript.cs` (2024-25)
El primer script: escribe en la Console. Está en `2024-25_U1_IntroUnity/Assets/MyScript.cs` y no está asignado a ningún objeto del proyecto.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class MyScript : MonoBehaviour
{
    // Start is called before the first frame update
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        Debug.Log("Hello World");
    }
}
```

**Cómo funciona:** `Start` se llama una vez antes del primer frame y aquí está vacío; `Update` se llama cada frame, así que `Debug.Log("Hello World")` llena la Console con un mensaje por frame.

### Primeros scripts del curso 2021-22 (`U3_IntroUnity`)
En 2021-22 la interfaz se daba dentro de la unidad 3 (Programación), y su proyecto tiene dos escenas:
- **`OperadoresYCondicionales`**: `Player` (FirstScript: `playerName = Atlas`, `playerLife = 100`, `playerDamage = 25`, `playerSpeed = 10`, `gravity = -9.8`, `isJumping = true`, `jumpForce = 12`), `Operator` (Operators: `firstValue = 7`, `secondValue = 4`), `Conditional` (Condition: `thatTheSecretNum = 7682`, `correctPasword = pizza`). Los tres están **desactivados**: se activa el que se quiere probar.
- **`InputsYComponentes`**: `Inputs` (InputTest, desactivado), `Components` (Components: `setBool = true`, `cube` → GameObject con un Cube) con una **Directional Light hija**.

#### `FirstScript.cs`
Declara variables de cada tipo básico y las muestra en la Console.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class FirstScript : MonoBehaviour
{
    // CamelCase para scripts/clases, funciones, etc. excepto las variables, que empiezan en minúscula.
    // Nombres descriptivos tanto para scripts, funciones y variables.
    public string playerName = "Atlas";
    public int playerLife = 100;
    public int playerDamage;
    public float playerSpeed;
    public float gravity = -9.8f;
    public bool isJumping;
    public float jumpForce;

    // Start, se ejecuta solo en el primer frame del juego. Antes que Update y después que Awake
    // Si queremos que nuestras fucniones funcionen han de ir dentro del ciclo de vida del juego, es decir
    // dentro de las funciones Awake, Start, FixedUpdate, Update, LateUpdate...
    private void Start()
    {
        MyFirstFunction();
    }
    // Recordar, CamelCase
    private void MyFirstFunction()
    {
        Debug.Log("Nombre de la entidad " + playerName);
        Debug.Log("Vida de la entidad " + playerLife);
        Debug.Log("Daño que hace la entidad " + playerDamage);
        Debug.Log("Velocidad " + playerSpeed);
        Debug.Log("Gravedad que se le aplica " + gravity);
        Debug.Log("¿Está saltando? " + isJumping);
        Debug.Log("Fuerza de salto " + jumpForce);
    }
}
```

**Cómo funciona:** los campos `public` aparecen en el Inspector, que es donde se les dan los valores del ejemplo (`Atlas`, 100, 25…); el valor escrito en el código es solo el inicial. `Start` llama una vez a `MyFirstFunction`, que concatena texto y variables con `+` en cada `Debug.Log`. Los comentarios recogen las normas de nombres del curso y que el código solo se ejecuta si se llama desde los métodos del ciclo de vida (Awake, Start, FixedUpdate, Update, LateUpdate).

#### `Operators.cs`
Las cinco operaciones aritméticas con dos enteros del Inspector.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Operators : MonoBehaviour
{
    public int firstValue;
    public int secondValue;

    //En este casos, usaremos una variable interna en cada función para evitar problemas. De lo contrario, podría solaparse el resultado.
    // private int result;

    private void Start()
    {
        Debug.Log("La suma de " + firstValue + " y " + secondValue + " es igual a " + Addition(firstValue, secondValue));
        Debug.Log("La resta de " + firstValue + " y " + secondValue + " es igual a " + Substract());
        Debug.Log("La multiplicar de " + firstValue + " y " + secondValue + " es igual a " + Multiplication());
        Debug.Log("La dividir de " + firstValue + " y " + secondValue + " es igual a " + Division());
        Debug.Log("El resto de dividir " + firstValue + " y " + secondValue + " es igual a " + ModulusOperator());
    }

    //Optimización
    // Podemos insertar cualquier parámetro int en esta función(envío de parámetros)
    // Esta función es de tipo int, es decir, devuelve un int
    private int Addition(int frutaA, int frutaB) // Suma
    {
        // Podemos crear variables que solo van a usarse dentro de la función. Esto se hace por comodidad u optimización
        int result;
        result = frutaA + frutaB;

        // Devolvemos el parámetro int
        return result;
    }

    private int Substract() // Suma
    {
        int result;
        result = firstValue - secondValue;

        return result;
    }
    private int Multiplication() // Suma
    {
        int result;
        result = firstValue * secondValue;

        return result;
    }
    private int Division() // Suma
    {
        int result;
        result = firstValue / secondValue;

        return result;
    }
    private int ModulusOperator() // Operador Modulo, devuelve el resto de una división
    {
        int result;
        result = firstValue % secondValue;
        return result;
    }
}
```

**Cómo funciona:** en `Start` se imprime el resultado de cada función. `Addition` recibe los dos valores como **parámetros**; las demás usan los campos de la clase directamente. Todas devuelven un `int` con `return` y usan una variable local `result` para que no se solapen los resultados. Con 7 y 4: suma 11, resta 3, multiplicación 28, división entera 1 y resto (`%`) 3.

#### `Condition.cs`
Ejemplos de `if/else`, `&&`, `||` y `switch`.

```csharp
using UnityEngine;

public class Condition : MonoBehaviour
{
    public bool button;

    public int secretNum; // Numero que pondrá el jugador
    public int thatTheSecretNum;// Numero que el jugador deberá acertar

    public string password; // Contraseña que pondrá el jugador
    public string correctPasword; // Contraseña que el jugador deberá acertar

    // Variable para el switcher
    public string elmentColor;

    private void Update()
    {
        //SwitcherFunction();
        //SecretNumber();
        //OpenDoor();
        //OpenDoorWithOr();
        //SetPower();
    }

    // Con una bolean encendemos o apagamos
    private void SwitcherFunction()
    {
        if(button == true)
        {
            Debug.Log("ON");
        }
        else
        {
            Debug.Log("OFF");
        }
    }

    // Comparamos dos numeros, uno definido por el diseñador y otro introducido por el jugador. Si coincide se abre, si no, no.
    private void SecretNumber()
    {
        if(secretNum == thatTheSecretNum)
        {
            Debug.Log("It's the correct number");
        }
        else
        {
            Debug.Log("Sorry, that's not the number ");
        }
    }

    //Usamos AND && - Para tener que cumplir varios condicionales a la vez, usamos AND &&
    private void OpenDoor()
    {
        if(secretNum == thatTheSecretNum && password == correctPasword)
        {
            Debug.Log("Bienvenido a Night City, puede pasar");
        }
        else
        {
            Debug.Log("Largo de aquí!!");
        }
    }
    //Usamos OR || - Para que sirva tanto una condición como otra, usamos OR || - En el teclado (Alt Gr + 1)
    private void OpenDoorWithOr()
    {
        if (secretNum == thatTheSecretNum || password == correctPasword)
        {
            Debug.Log("Bienvenido a Night City, puede pasar");
        }
        else
        {
            Debug.Log("Largo de aquí!!");
        }
    }

    // El Switch nos permite asignar varias acciones dependiendo del valor que tome el parámetro
    private void SetPower()
    {
        // En este caso el parámetro es la variable "String"
        switch (elmentColor)
        {
            // Si el string == "red" usará este poder, y así con el resto
            // Estamos usando un string, pero esto serviria con cualquier otra, por ejemplo:
            // Un int sería así
            // case 5: ....
            case "red":
                Debug.Log("You have the power of FIRE");
                break;
            case "blue":
                Debug.Log("You have the power of WATER");
                break;
            case "green":
                Debug.Log("You have the power of PLANTS");
                break;
            default:
                Debug.Log("You don't have any power");
                break;
        }
    }
}
```

**Cómo funciona:** todas las llamadas de `Update` están comentadas; se descomenta una para probarla, y entonces se evalúa en cada frame con los valores que se cambien en el Inspector en Play Mode.
- `SwitcherFunction`: `if/else` sobre un `bool`.
- `SecretNumber`: compara el número del jugador con el del diseñador (`7682`).
- `OpenDoor`: `&&` exige número **y** contraseña correctos (`pizza`); `OpenDoorWithOr`: `||` acepta cualquiera de los dos.
- `SetPower`: `switch` sobre un `string`, con `default` para cualquier otro valor.

#### `InputTest.cs`
Lee todos los tipos de input del Input Manager clásico.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class InputTest : MonoBehaviour
{
    private bool constantButton;
    private bool constantKey;

    private bool instantButton;
    private bool instantKey;

    private float axis;
    private float axisRaw;

    // Update, se ejecuta solo en el primer frame del juego. Antes que Update y después que Awake
    private void Update()
    {
        GetInput();
        DebugInput();
    }

    // Función que se encarga de los inputs
    private void GetInput()
    {
        constantButton = Input.GetButton("Button");
        constantKey = Input.GetKey(KeyCode.P);

        instantButton = Input.GetButtonDown("Button");
        instantKey = Input.GetKeyDown(KeyCode.J);

        axis = Input.GetAxis("Horizontal");
        axisRaw = Input.GetAxisRaw("Vertical");
    }

    //Función que se encarga de debugear
    private void DebugInput()
    {
        //Debug.Log(instantButton);
    }
}
```

**Cómo funciona:** en cada `Update`, `GetInput` guarda el estado de cada input:
- `GetButton` / `GetKey`: `true` **mientras** se mantiene pulsado; `GetButtonDown` / `GetKeyDown`: `true` solo **en el frame** en que se pulsa.
- `"Button"` es un eje creado en **Project Settings > Input Manager** (tecla `space`, alternativa `m`), mientras que `KeyCode.P` o `KeyCode.J` son teclas concretas.
- `GetAxis("Horizontal")` devuelve un valor suavizado entre -1 y 1; `GetAxisRaw("Vertical")` devuelve -1, 0 o 1 sin suavizado.
`DebugInput` tiene el `Debug.Log` comentado para mostrar el input que se quiera. El comentario de `Update` dice «se ejecuta solo en el primer frame», pero está copiado del de `Start`: `Update` se ejecuta cada frame.

#### `Components.cs`
Acceso a un componente de un hijo (la luz) y a otro GameObject.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Components : MonoBehaviour
{
    // Boleana que activa o desactiva la luz
    public bool setBool;
    // Componente al cual vamos acceder y modificar - Como usamos GetComponent lo podemos tener en privado
    private Light setLight;

    // Acceso a un GameObject - Como lo añadimos desde el inspector lo ponemos público
    public GameObject cube;


    private void Awake()
    {
        // Guardamos el componente en la variable con un GetComponent()
        setLight = GetComponentInChildren<Light>();
    }

    private void Update()
    {
        //if(setBool)SetState();
        
        SetLightState();
    }

    private void SetState()
    {
        // Activar o desactivar GameObject
            // cube.SetActive(setBool);

        // Destruir GameObject
            // Destroy(cube, 2f);
    }

    //Ejercicio
    private void SetLightState()
    {
        // Accedemos al componente y lo activamos/desactivamos con la boleana
        setLight.enabled = setBool;

        // Según el Input cambiamos a un color o a otro
        if (Input.GetKeyDown(KeyCode.B))
        {
            setLight.color = Color.blue;
        }
        else if (Input.GetKeyDown(KeyCode.R))
        {
            setLight.color = Color.red;
        }
        else if (Input.GetKeyDown(KeyCode.G))
        {
            setLight.color = Color.green;
        }
        else if(Input.GetKeyDown(KeyCode.W))
        {
            setLight.color = Color.white;
        }

    }
}
```

**Cómo funciona:**
- `Awake` guarda una vez la referencia a la `Light` de la Directional Light hija con `GetComponentInChildren<Light>()`; por eso el campo puede ser `private`. `cube` se asigna arrastrándolo en el Inspector, por eso es `public`.
- En cada `Update`, `SetLightState` enciende o apaga el componente con `setLight.enabled = setBool` (marcando la casilla en el Inspector durante el Play Mode) y cambia el color con B, R, G o W usando `GetKeyDown`.
- `SetState` (sin llamar) muestra las alternativas comentadas: `cube.SetActive(setBool)` para activar/desactivar el GameObject entero y `Destroy(cube, 2f)` para destruirlo a los 2 segundos.

### Ejercicio E4 · Movimiento del coche (2024-25)
Proyecto `2024-25_E123 - Intro Unity/E4_CarMovement`: escena con un `Terrain`, un `Car` y dos flechas animadas `Arrow A` y `Arrow B` (prefabs), ordenada con separadores `-----Terrain-----`, `-----Lights-----`, `-----Element-----`, `-----Camera-----`.

> [!WARNING]
> `CarMovement` y `CarPointer` **no están asignados** a ningún objeto. `Car_prefab` lleva un script que no está en el proyecto (campos `pointPosition`, `approachDistance = 3`, `approachAreaColor`, `maxSpeed = 5`, `smoothSpeed = 10`, `rotationSpeed = 5`), así que solo se documentan los dos scripts que sí existen.

#### `CarMovement.cs`
Cuatro formas de mover el coche, numeradas en los comentarios; `Update` solo llama a la última.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CarMovement : MonoBehaviour
{
    //AB Movement
    public float interpolationValue;
    public Transform A;
    public Transform B;

    //public Vector3 target;
    public Transform target; //PointA
    private float pointDistance;

    private Vector3 carDirection;
    public float carSpeed = 5;

    private void Update()
    {
        ManualControlCameraView();
    }


    private void MovementAB()
    {
        //1 Desplazamiento sin dirección o interpolado
        transform.position = Vector3.Slerp(A.position, B.position, interpolationValue);
        transform.position = Vector3.Slerp(transform.position, target.position, carSpeed * Time.deltaTime);
    }
    private void CalculateDistance()
    {
        //2) Distance
        pointDistance = Vector3.Distance(transform.position, target.position);
        Debug.Log(pointDistance);
    }

    private void AutoControl()
    {
        //3 Control automático
        carDirection = target.position - transform.position;
        pointDistance = carDirection.magnitude;

        carDirection.Normalize();

        if (pointDistance >= 0.1)
        {
            transform.position += carDirection * carSpeed * Time.deltaTime;
        }
    }

    private void ManualControl()
    {
        //4 Control manual
        float xInput = Input.GetAxis("Horizontal");
        float zInput = Input.GetAxis("Vertical");

        carDirection = new Vector3(xInput, 0, zInput);
        carDirection.Normalize();

        transform.position += carDirection * carSpeed * Time.deltaTime;
    }

    private void ManualControlCameraView()
    {
        //4 Control manual
        float xInput = Input.GetAxis("Horizontal");
        float zInput = Input.GetAxis("Vertical");

        Transform cam = Camera.main.transform;

        carDirection = cam.forward * zInput + xInput*cam.right;
        carDirection.y = 0;
        carDirection.Normalize();

        transform.position += carDirection * carSpeed * Time.deltaTime;
    }
}
```

**Cómo funciona:**
1. `MovementAB`: `Vector3.Slerp(A, B, interpolationValue)` coloca el coche entre A y B según un valor de 0 a 1. La segunda línea, `Slerp(transform.position, target.position, carSpeed * Time.deltaTime)`, lo acerca al objetivo una fracción de la distancia restante en cada frame, así que frena al llegar. Si se llama, la segunda línea sobrescribe la primera.
2. `CalculateDistance`: `Vector3.Distance` entre el coche y el objetivo, mostrada en la Console.
3. `AutoControl`: dirección = `target.position - transform.position`; su `magnitude` es la distancia y `Normalize()` la deja en longitud 1. Mientras la distancia sea `>= 0.1`, avanza `carDirection * carSpeed * Time.deltaTime` (velocidad constante en unidades por segundo).
4. `ManualControl`: construye la dirección con `GetAxis("Horizontal")` en X y `GetAxis("Vertical")` en Z, la normaliza (para que en diagonal no vaya más rápido) y mueve el coche.
5. `ManualControlCameraView` (la activa): igual, pero relativa a la cámara: `cam.forward * zInput + xInput * cam.right`, anulando `y` para que el coche no se hunda ni se eleve si la cámara mira hacia abajo.

#### `CarPointer.cs`
Mueve el objeto al punto del mundo donde se hace clic.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CarPointer : MonoBehaviour
{
    private void Update()
    {
        if (Input.GetMouseButtonDown(0))
        {
            Ray ray = Camera.main.ScreenPointToRay(Input.mousePosition);
            RaycastHit hit;
            if (Physics.Raycast(ray, out hit, 100))
            {
                transform.position = hit.point;
            }
        }
    }
}
```

**Cómo funciona:** al pulsar el botón izquierdo (`GetMouseButtonDown(0)`), `Camera.main.ScreenPointToRay(Input.mousePosition)` crea un rayo desde la cámara a través del cursor; si `Physics.Raycast` choca con un collider a menos de 100 unidades, el objeto se coloca en `hit.point`.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Unity Hub | Launcher que instala versiones del editor (preferiblemente LTS) y crea o añade proyectos. |
| Assets / Packages / ProjectSettings | Carpetas del proyecto que contienen el trabajo propio; las que hay que conservar al mover un proyecto. |
| GameObject | Cualquier objeto de la escena; su comportamiento lo dan sus componentes. |
| Componente | Pieza que se añade a un GameObject desde el Inspector (Add Component): físicas, luz, cámara, scripts… |
| Parenting | Meter un objeto dentro de otro en la Hierarchy; el hijo hereda posición, rotación y escala del padre. |
| Objeto principal (pivote) | GameObject vacío padre con el Transform en reset que lleva las funciones principales del objeto. |
| Prefab | Archivo con un objeto ya configurado; los cambios se aplican a todas sus instancias. |
| Play Mode | Ejecución del juego en la ventana Game; los cambios hechos en él son temporales. |
| Pivot / Center · Global / Local | Dónde se coloca la herramienta de transformación y con qué ejes trabaja. |
| .unitypackage | Archivo de Export/Import Package para compartir assets entre proyectos. |

## Errores comunes
- **Hacer cambios en Play Mode** y esperar que se guarden: se pierden al parar.
- **Escalar el objeto principal** o dejarle el Transform sin resetear: rompe el pivote y las transformaciones que heredan los hijos.
- **No elegir la resolución al principio** en la ventana Game.
- **Mover solo parte del proyecto sin Assets, Packages o ProjectSettings**, o abrirlo seleccionando una subcarpeta en vez de la carpeta principal.
- **Activar el snapping en modo Local**: la cuadrícula solo funciona en Global.

## Ejercicios
1. **Creación de objetos y prefabs** (2025-26 «IntroUnity»): con los objetos básicos de Unity, construir correctamente y crear un prefab de: árbol, muñeco o robot, mueble, vehículo y objeto de la calle. Recordatorios: objeto vacío como padre y pivote; los objetos compuestos agrupados en un objeto que represente la geometría; carpeta `Prefabs`; se puede crear un material y arrastrarlo al objeto. La versión 2023-24 pide árbol, muñeco de nieve, consola y vehículo.
2. **Exporta tus prefabs y compártelos** (2025-26 «IntroUnity»): con Export Package (solo el título de la diapositiva).
3. **Uso del prefab** (2023-24): en la escena importada, construir una **farola** con figuras básicas, añadirle material y un punto o foco de luz, crear el prefab, colocar farolas a lo largo de la calle y ajustar la **Directional Light** para que sea de noche. Solución en el proyecto 2023-24 (`StreetLight.prefab`, escena `Scene II - Prefab`).
4. **Construcción de ciudad** (2023-24): con los prefabs incluidos en el package, construir una ciudad (escenas `Scene III - MyCity` / `Scene III - City`).
