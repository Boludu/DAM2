# 09 · Interfaz en Unity: Canvas y programación de UI

> **Fuentes:** presentaciones `U03_Interfaz/2024-25_Unidad 3 - Interfaz en Unity.pptx`, `U03_Interfaz/2024-25_Unidad 3 - Interfaz_ Programación.pptx`, `U04_Interfaz/2023-24_Unidad 4 - Interfaz en Unity.pptx`, `U04_Interfaz/2023-24_Unidad 4 - Interfaz_ Programación.pptx`, `U03_Interfaz/2022-23_Unidad 3 - Interfaz en Unity.pptx`, `U03_Interfaz/2022-23_Unidad 3 - Interfaz_ Programación.pptx` · proyectos `U03_Interfaz/2024-25_U3_Interfaz_v2` (Unity 2022.3.47f1), `U03_Interfaz/2024-25_U3_Interfaz`, `U07_Interfaz/2025-26_U7_Interface` (Unity 6000.2.10f1), `U03_Interfaz/2022-23_U3_Interface`, `U03_Interfaz/2022-23_V2D_Interface` (Unity 2021.3.2f1), `U04_Interfaz/2021-22_Interface/U4_InterfazDeUnity` (Unity 2020.3.20f1)
> **Versiones:** base 2024-25 (presentación más completa con Canvas, Rect Transform y anclajes desglosados; proyecto `_v2` con menú, HUD, pausa y cambio de escena funcionando) · añadido de 2023-24: explicación del sprite 3x3 (Texture Type, Pixels Per Unit, Sprite Editor) · añadido de 2022-23: cámara solo para UI, ejercicios, `UIGameplayManager`/`GameManager`/`LightController` (el código que aparece en las diapositivas de programación) y el menú con cámaras Cinemachine del proyecto V2D · 2021-22: `UIGameManager` (pausa con toggle y vida con corazones) y `UIMenuManager` · 2025-26: `SceneController` limpio, `UIGameOverController` funcional y HUD de monedas/vidas · presentación de programación: idéntica en 2022-23, 2023-24 y 2024-25
> **Anterior:** [08 · Diseño de interfaces (UI/UX)](08-diseno-interfaces.md) · **Siguiente:** [10 · Organización de un proyecto](10-organizacion-proyecto.md)

## Objetivos
- Crear una interfaz en Unity con Canvas y EventSystem y elegir el modo de render adecuado (Overlay, Camera, World Space).
- Colocar elementos con Rect Transform y anclajes para que la UI se adapte a distintas resoluciones.
- Usar los componentes Image (Sliced, Tiled, Filled, máscaras), Text/TextMeshPro, Button y los extras (Toggle, Slider, Dropdown, Input Field, Scroll View).
- Ejecutar funciones desde eventos de la interfaz (`OnClick()`, `EventTrigger`) y cambiar de escena con `SceneManager`.
- Actualizar la interfaz por código (`fillAmount`, `text`) a partir de los stats del jugador.
- Pausar el juego con `Time.timeScale` y gestionar pantallas activando y desactivando objetos.

## Teoría

### Crear una interfaz: Canvas y EventSystem
Una vez diseñada la interfaz (UX y UI, tema anterior: [08 · Diseño de interfaces](08-diseno-interfaces.md)) se construye en Unity como cualquier otro objeto: clic derecho en la Hierarchy → **UI** y se elige un elemento. Al crear el primero, Unity:
- crea automáticamente un **Canvas** (el espacio de trabajo de la interfaz) y un **EventSystem**;
- coloca el elemento elegido como hijo del Canvas.

**EventSystem.** Define cómo moverse por la interfaz y permite ejecutar los **eventos** (todas las interacciones que la interfaz permite).
- **First Selected:** primer elemento seleccionado (suele ser un botón); marca dónde empieza la navegación.
- **Navegación:** se ajusta en cada elemento interactivo y define cómo se mueve el usuario por la interfaz con los inputs.
- Siempre le acompaña el **Standalone Input Module**, que configura los inputs de navegación y está ligado al Input Manager.

### Canvas
Es el área de trabajo de la UI: todos los elementos van dentro como hijos y usan **RectTransform** en lugar de Transform.

**Orden de render según la jerarquía:** el elemento que está más arriba en la Hierarchy se dibuja más atrás; los hijos cumplen la misma norma. Por eso un fondo va el primero y los botones debajo de él.

El componente **Canvas** se encarga del renderizado. Tiene tres modos (Render Mode):

| Modo | Cómo se coloca | Detalles |
| --- | --- | --- |
| **Screen Space - Overlay** | En la pantalla, independiente de los demás elementos de la escena | El tamaño se adapta a la resolución y se superpone sobre el render de la escena |
| **Screen Space - Camera** | En un plano a cierta distancia de la cámara | Tamaño y perspectiva dependen de la configuración de la cámara; permite perspectiva (rotar elementos) |
| **World Space** | Como un objeto 3D más de la escena | Width y Height a 1 (curso 2022-23); el **Sorting Layer** y **Order in Layer** definen el orden de renderizado |

**Cámara solo para la interfaz (opción, curso 2022-23).** Para usar Screen Space - Camera con una cámara dedicada:
1. Crear una cámara `UICamera` hija de la Main Camera.
2. Culling Mask: en la Main Camera quitar la layer **UI**; en la UICamera dejar **solo UI**.
3. Clear Flags de la UICamera: **Depth Only**.
4. Depth de la UICamera mayor que el de la Main Camera.

El proyecto 2022-23 `U3_Interface` tiene esta configuración (Main Camera → UICamera).

Además del Canvas, el objeto lleva otros dos componentes:
- **Canvas Scaler:** escala y adapta sprites y texto. UI Scale Mode según píxeles (recomendado), según resolución o según escalas físicas. **Scale Factor** y **Reference Pixels Per Unit** ajustan la resolución de imágenes y texto.
- **Graphic Raycaster:** determina qué objetos afectan al Raycast (la interacción con el clic). Solo para casos puntuales; normalmente se dejan las opciones por defecto.

### Rect Transform y anclajes
Es el Transform de los elementos del Canvas; sus opciones están pensadas para gráficos, no para 3D:
- Según el modo, sus campos determinan la posición de cada lado del rectángulo o la posición, la altura y la anchura del objeto.
- **Pivot** y **Rotation** modifican pivote y rotación.
- **Scale: NUNCA escalar el objeto** (dejar siempre en 1). Para cambiar el tamaño se usan las opciones de RectTransform (ancho/alto).
- **Anclaje (Anchors):** determina cómo se estira y posiciona el gráfico respecto a la resolución o al padre. Consejo: hacer coincidir el anclaje con el rectángulo del gráfico.
- **Anchor Presets:** posiciones predeterminadas de anclaje, pivote y posición. Con **Shift** y **Alt** se ven más alternativas (fijar también pivote y posición).

![Anclaje que mantiene posición frente a anclaje que mantiene proporción](img/09/anclaje-rect-transform.png)

En la imagen: a la izquierda los cuatro anclajes juntos en un punto (centro arriba o esquina): el botón **mantiene su posición** respecto a ese punto. A la derecha los anclajes separados en los extremos del padre: el botón **mantiene la proporción** (los márgenes son porcentajes del padre), así que se estira con la resolución.

### Image (Image, Panel, Raw Image)
El componente **Image** muestra sprites. El objeto **Panel** es en realidad un Image, y muchos otros elementos de UI (botones, sliders…) se componen de imágenes. **Raw Image** acepta cualquier tipo de imagen sin ser sprite; solo se usa en casos necesarios. Para que un archivo sirva en un Image hay que configurarlo como Sprite en su Inspector.

| Propiedad | Uso |
| --- | --- |
| Source Image | Sprite o imagen |
| Color | Tinte que se aplica |
| Raycast Target / Raycast Padding | Colisión con el cursor y su "collider" |
| Maskable | Permite que una máscara le afecte |
| Image Type | **Simple** (escala) · **Sliced** (estira cada parte del sprite 3x3) · **Tiled** (repite cada parte) · **Filled** (escala y rellena según `Fill Amount`) |

#### Recuadro personalizado: sprite 3x3 para Sliced y Tiled
1. **Crear una imagen 3x3.** La imagen se divide en 9 cuadrados que Unity usará como "piezas" para construir un rectángulo de cualquier tamaño: las esquinas se quedan igual y las piezas centrales se **estiran** (Sliced) o se **repiten** (Tiled).
2. **Importar y configurar** (detalle del curso 2023-24). Todo archivo muestra información en el Inspector, no solo los GameObject:
   - **Texture Type:** Sprite (2D and UI).
   - **Pixels Per Unit:** configura la resolución, es decir, cuántos píxeles ocupan una unidad de Unity.
   - **Filter Mode:** suavizado de píxeles (o no, para pixel art).
   - **Sprite Editor:** permite cambiar pivote y bordes. Las líneas verdes delimitan los cortes, es decir, cómo se crean las "piezas". Tiene más funciones que se verán más adelante; estas son las necesarias para un recuadro o botón.
3. **Incorporar a la escena:** asignar el sprite al Image, comprobar que aparecen las piezas y elegir Image Type **Sliced** o **Tiled**.

#### Máscaras
Una máscara es otra imagen que oculta parte de los sprites hijos. Ejemplo del curso: una fila de corazones de vida.
1. Crear dos grupos de imágenes: **background** (corazones oscuros, siempre visibles) y **principal** (corazones de color, los que tendrán la máscara). Emparentar correctamente: los corazones principales son hijos del objeto máscara.
2. En el padre de los principales, añadir un **Image** con el sprite que hará de máscara (un rectángulo completo), de tipo **Filled** para crear un efecto cortina.
3. Añadir al mismo padre el componente **Mask** y desactivar **Show Mask Graphic** para dejar de ver la imagen que hace de máscara.
4. Ajustar la máscara con el **Fill Amount** del Image.

![Jerarquía de la máscara de corazones](img/09/mascara-jerarquia.jpg)

![Máscara Filled horizontal con Fill Amount 0.3333: solo se ve un corazón](img/09/mascara-fill-amount.jpg)

Con Fill Method Horizontal, Fill Origin Left y Fill Amount = 0.3333 solo se ve el primer corazón de color. Esto es lo que el script `PlayerStats` del ejemplo cambia por código.

### Text: Legacy y TextMeshPro
Existen dos versiones: **Text (Legacy)**, con opciones básicas, y **TextMeshPro (TMP)**, una mejora con opciones avanzadas y más control.

| Text (Legacy) | Text (TMP) |
| --- | --- |
| **Text**: el texto; es el parámetro que se cambia por código | **Text Input**: el texto; es el parámetro que se cambia por código |
| Character Options: estilo y tamaño de fuente | Text Style, Font Style & Size |
| Paragraph: alineado, adaptación horizontal/vertical, **Best Fit** (adapta el tamaño de la fuente) | Alignment, Spacing Options, Wrapping & Overflow |
| Color | Vertex Color |
| Material, Raycast, Maskable | Mapping (UV, para shaders) |

En TMP, las fuentes se usan a través de un **Font Asset** que hay que crear en la carpeta del proyecto (según las diapositivas, "todavía no funciona del todo bien").

### Button
Es un Image con el componente **Button** y un texto como hijo. Detecta todo tipo de interacciones con el ratón y ejecuta el evento **`OnClick()`**: llama a funciones públicas de cualquier script o componente de la escena; la ejecución dura un solo frame por clic.
- **Transition:** cambia el color, el sprite o la animación según el estado del botón: Normal, Highlighted, Pressed, Selected y Disabled.
- **Navigation:** permite ver (Visualize) y configurar la navegación con teclado/mando. Todo elemento interactivo (Button, Slider, Input Field…) la tiene; conviene combinarla con el **First Selected** del EventSystem.

### Extras: Toggle, Slider, Dropdown, Input Field y Scroll View
Las diapositivas los presentan con su jerarquía e Inspector:

![Toggle y Slider: jerarquía e Inspector](img/09/toggle-slider.png)

- **Toggle** (Background → Checkmark, Label): casilla con `Is On`, `Graphic` (el Checkmark), `Group` (Toggle Group) y evento **On Value Changed (Boolean)**.
- **Slider** (Background, Fill Area → Fill, Handle Slide Area → Handle): `Fill Rect`, `Handle Rect`, `Direction`, `Min Value`/`Max Value`, `Whole Numbers`, `Value` y **On Value Changed (Single)**.

![Dropdown e Input Field: jerarquía e Inspector](img/09/dropdown-inputfield.png)

- **Dropdown (Legacy)** (Label, Arrow, Template → Viewport → Content, Scrollbar): lista de `Options` (texto + sprite), `Caption Text`, `Item Text` y **On Value Changed (Int32)**.
- **InputField (Legacy)** (Placeholder, Text): `Character Limit`, `Content Type`, `Line Type`, `Placeholder` y los eventos **On Value Changed**, **On Submit** y **On End Edit (String)**.

![Scroll View: Scroll Rect y objeto Content](img/09/scroll-view.png)

- **Scroll View** (Viewport → Content, Scrollbar Horizontal/Vertical): el componente **Scroll Rect** desplaza el objeto **Content**, que es donde se colocan las imágenes y textos. Opciones: Horizontal/Vertical, Movement Type (Elastic), Inertia, visibilidad de las barras y **On Value Changed (Vector2)**.

### Programación: eventos de la interfaz
El EventSystem permite interactuar directamente con la interfaz. Varios componentes ejecutan eventos:
- `OnClick()` en Button (el más común),
- `OnValueChanged()` en Input Field, Scroll Rect, Dropdown…,
- `OnSubmit()` en Input Field…

Todos están en el propio componente y funcionan igual:
1. Añadir un evento con **+**.
2. Arrastrar un **objeto de la escena** que tenga el script o componente.
3. Elegir **Script o Componente → Función**.
4. Si la función tiene parámetro, escribirlo o arrastrarlo en el campo que aparece.

Se pueden ejecutar varias funciones, de distintos scripts o componentes, en el mismo evento. Ejemplo de función con parámetro (proyecto 2022-23): `LightController.LightSwitcher(Light sceneLight)`, a la que el botón le pasa la luz de la escena.

**EventTrigger.** Para eventos que el componente no trae, se añade el componente **Event Trigger** → *Add New Event Type* (PointerEnter, PointerExit, PointerDown, PointerUp, PointerClick, Drag, Drop, Scroll, Select, Deselect, Move, BeginDrag, EndDrag, Submit, Cancel…). El proceso es el mismo: añadir objeto, seleccionar componente, seleccionar función.

![Event Trigger: tipos de evento disponibles](img/09/event-trigger.jpg)

### Scene Management
`UnityEngine.SceneManagement` es una librería con funciones para controlar escenas. Hay que incluirla en el script con `using`: al incluir una librería se accede a todos sus parámetros y funciones, de forma parecida a instalar un package de Unity Registry solo cuando hace falta.

Para cambiar de escena:
- En **Build Settings** incluir todas las escenas que se vayan a ejecutar en la build.
- Programar una función con un parámetro `string` para elegir la escena.
- Llamarla desde el `OnClick()` de un botón o desde otro script (por ejemplo, al perder la vida, pantalla de Game Over). En ambos casos el texto debe ser **el mismo nombre** que la escena.

![Build Settings con las tres escenas del proyecto 2022-23](img/09/build-settings.jpg)

### Acceso a la interfaz desde código
Todos los elementos de la interfaz son componentes, así que se puede acceder a ellos por programación. Se hace cuando la información mostrada varía según parámetros del juego. Los más usados:
- **Texto:** nivel, nombres de ítems, objetivos…
- **Imagen:** barras de vida y de experiencia, sprites de ítems…

Pasos (diapositivas, código del proyecto 2022-23):
1. Añadir `using UnityEngine.UI;` y declarar variables `Image` y `Text` (o `TextMeshProUGUI` con `using TMPro;`).
2. Acceder al script que tiene la vida (`PlayerStats`, con "vida" y "vida máxima"). Se reparten las responsabilidades: **PlayerStats** actualiza los stats del player y **UIGameplayManager** actualiza la interfaz con la información que recibe de PlayerStats.
3. Crear `UpdatePlayerStats()` y llamarla desde **`LateUpdate()`**, que se ejecuta al final del ciclo del frame (después de que todo el juego haya actualizado los valores).
4. En `UpdatePlayerStats()`:
   - Image: `fillAmount` = vida / vida máxima (valor entre 0 y 1).
   - Texto: `text` = vida convertida con `ToString()`.

### Pausar el juego
Se crea un script **GameManager**: el script principal, con las funciones generales de control del juego, accesible para todos los scripts. Tiene una función pública `SetTimeScale(bool isGamePaused)`: siempre que se llame hay que indicar si se pausa o no, y usa `Time.timeScale` (0 = pausado, 1 = velocidad normal). En el proyecto base la pausa la hace directamente `UIGameplayController`.

> [!NOTE] Ampliación
> `Time.timeScale = 0` detiene todo lo que depende de `Time.deltaTime` y la física, pero `Update()` se sigue ejecutando. Por eso se puede seguir leyendo la tecla Escape para cerrar la pausa.

## Ejemplo práctico: menú, HUD, pausa y Game Over (2024-25)
Proyecto `U03_Interfaz/2024-25_U3_Interfaz_v2` (Unity 2022.3.47f1, Input Manager antiguo, TextMeshPro). Build Settings: `MainMenuScreen` → `Gameplay` → `GameOver`. Una cuarta escena, `_Canvas`, es de prueba: un Canvas en Screen Space - Camera, otro en Screen Space - Overlay, un Canvas World Space hijo de un Player 3D y una barra de vida `lifebar.png` Filled.

Todas las pantallas siguen la misma idea: **cada pantalla es un objeto hijo del Canvas** (`... - Screen`) que se activa o desactiva con `SetActive`. Todos los Canvas usan Canvas Scaler en *Constant Pixel Size* (UI Scale Mode = 0).

### Objetos de la escena
**MainMenuScreen**
- **MainMenu - Canvas**: tres pantallas hijas: `MainMenuScreen - Screen` (fondo, título y botones StartButton, Credits Button, Exit Button con sprite `RectangleSprite.png` Sliced), `TitleScreen - Screen` (título y un botón "Press here to start") y `CreditsMenu - Screen` (panel `speech hgss 7.png` Sliced y botón Return).
- **UIMenuController**: UIMenuController (titleScreen → TitleScreen - Screen, menuScreen → MainMenuScreen - Screen, creditsScreen → CreditsMenu - Screen).
- **SceneController** (prefab `Assets/Prefab/SceneController.prefab`): SceneController. Está en las tres escenas para que los botones puedan llamar a `ChangeScene`.
- **EventSystem** con Standalone Input Module; **Bg Music - Audio Source**.

**Gameplay**
- **Gameplay UI - Canvas**: `PauseMenu - Screen` (botones Resume, Restart, Main Menu) y `GameplayHUD - Screen` con:
  - `Heart - BG` (tres corazones oscuros) y `Heart - Mask` (Image Filled con Mask y tres corazones de color como hijos): la máscara de la teoría.
  - `HealthBar - Image` (`healthbar.png`, Filled) sobre `HealthBar - bg image`, y `Health - Text (TMP)` con el porcentaje.
  - `Image (3)`: corazón suelto cuyo sprite cambia en la variante "Juanjo" (ver más abajo).
- **Player**: PlayerStats (actualPlayerHealth = 100, maxPlayerHealth = 100, healthBar → **Heart - Mask**, healthImage → Image (3), healthNumber → Health - Text (TMP), fullHealthSprite = heart.png, midleHealthSprite = healthButton.png). Es un objeto vacío: no hay personaje, solo los stats.
- **DamageController**: DamageController (playerStats → Player, damageValue = 10, doDamageTime = 2). Simula enemigos: quita vida cada 2 s.
- **UIGameplayController**: UIGameplayController (pauseMenuScreen → PauseMenu - Screen).
- **UIGameplayController (1)**: UIGameOverController (gameOverScreen sin asignar; en `_v2` el script está comentado).
- **SceneController** (prefab), **EventSystem**, **Audio Source**.

**GameOver**
- **GameOver UI - Canvas** → `GameOver - Screen`: fondo, imagen y botones Menu ("MAIN MENU") y Restart ("RESTART").
- **SceneController** (prefab), **EventSystem**.

Los `OnClick()` de los botones se configuran en el Inspector con las funciones públicas de los scripts siguientes (`CloseTitleScreen`, `SetCreditsScreenActive`, `CloseGame`, `ChangeScene`, `ClosePauseMenuScreen`…).

### Scripts

#### `UIMenuController.cs`
Gestiona las pantallas del menú principal. Sus funciones públicas se asignan a los `OnClick()` de los botones.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;


public class UIMenuController : MonoBehaviour
{
    public GameObject titleScreen;
    public GameObject menuScreen;
    public GameObject creditsScreen;

    //Utilizar .SetActive(false) o .SetActive(true) -> Para activar o desactivar menus

    private void Start()
    {
        //Title screen debe estar activada
        //  - Se combina con la jerarquía (debe estar encima del resto de pantallas)
        titleScreen.SetActive(true);
        creditsScreen.SetActive(false);
    }

    public void CloseTitleScreen()
    {
        titleScreen.SetActive(false);
    }

    //Abrir y cerrar menú en la misma función
    public void SetCreditsScreenActive(bool newActive)
    {
        creditsScreen.SetActive(newActive);
    }

    public void CloseGame()
    {
        Application.Quit();
        Debug.Log("Close game");
    }
}
```

**Cómo funciona:**
- `Start()` deja activa la TitleScreen y oculta los créditos. La TitleScreen tapa el menú porque está por debajo en la Hierarchy (se dibuja encima, ver *Orden de render*).
- `CloseTitleScreen()`: el botón "Press here to start" desactiva la TitleScreen y deja ver el menú principal.
- `SetCreditsScreenActive(bool newActive)`: una sola función abre y cierra los créditos según el parámetro `bool` que se marque en el `OnClick()` de cada botón (abrir desde Credits, cerrar desde Return).
- `CloseGame()`: `Application.Quit()` cierra la build (en el editor no hace nada, de ahí el `Debug.Log`).
- `menuScreen` se asigna pero no se usa en el código.

#### `SceneController.cs`
Cambia de escena por nombre. Está en un prefab para tenerlo en todas las escenas.

```csharp
using System.Collections;
using System.Collections.Generic;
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

Esta es la versión de 2025-26 (idéntica en lógica a las de 2021-22, 2022-23 y V2D, que solo cambian el nombre del método: `LoadScene`, `SetLoadScene`, `SceneChange`). `SceneManager.LoadScene(sceneName)` descarga la escena actual y carga la indicada; el nombre debe coincidir con el de la escena y esta debe estar en Build Settings.

> [!TIP] Variante 2024-25 (proyecto base)
> El `SceneController` de 2024-25 muestra seguidas las tres operaciones de `SceneManager`:
> ```csharp
>     public void ChangeScene(string sceneName)
>     {
>         //Carga escena
>         SceneManager.LoadScene(sceneName);
>
>         //Añadir escena
>         SceneManager.LoadScene(sceneName, LoadSceneMode.Additive);
>
>         //Eliminar escena
>         SceneManager.UnloadSceneAsync(sceneName);
>     }
> ```
> `LoadSceneMode.Additive` añade la escena sin quitar las que ya están cargadas y `UnloadSceneAsync` la elimina.

> [!NOTE] Ampliación
> Tal como está escrito, ese método ejecuta las tres líneas en cada llamada (carga, añade otra copia y la descarga), así que sirve como demostración de la API, no como cambio de escena. Para cambiar de escena basta la primera línea, como en la versión de 2025-26.

#### `PlayerStats.cs`
Guarda la vida del jugador, recibe el daño y actualiza la barra y el texto del HUD.

```csharp
using System.Collections;
using System.Collections.Generic;
using TMPro; //Librería Text Mesh Pro --> Para acceder a sus componentes
using UnityEngine;
using UnityEngine.UI; //Librería de Interfaz de Unity --> Para acceder a sus componentes

public class PlayerStats : MonoBehaviour
{
    public float actualPlayerHealth;
    public float maxPlayerHealth;

    public Image healthBar;

    public Image healthImage;
    //public Text healthNumber; --> Es el texto "legacy" de Unity
    public TextMeshProUGUI healthNumber; //Este es el texto --> TMP o Text Mesh Pro
    
    //Juanjo
    public Sprite fullHealthSprite;
    public Sprite midleHealthSprite;
    public int damageCount;


    private void Start()
    {
        actualPlayerHealth = maxPlayerHealth;
        damageCount = 0;
    }

    private void Update()
    {
        UpdatePlayerUI();
    }

    public void UpdatePlayerHealth(float value)
    {
        //Diseño de vida Juanjo
        //damageCount++;
        //

        //Se le suma el valor que recibe a "actualPlayerHealth"
        //actualPlayerHealth = actualPlayerHealth + value;

        actualPlayerHealth += value;

        if (actualPlayerHealth <= 0) 
        {
            actualPlayerHealth = 0;
            //GameOver -- Normal
            FindObjectOfType<SceneController>().ChangeScene("Gameplay");



            //Buscar y acceder directamente a SceneController y ejecutar el cambio de escena
            // - El string "GameOver" debe ser exactamente igual que la escena
            //UIGameOverController gameOverScreen = FindObjectOfType<UIGameOverController>();
            //gameOverScreen.gameOverScreen.SetActive(true);
            //gameOverScreen.playerIsDead = true;
        }
    }

    private void UpdatePlayerUI()
    {
        /*Diseño de vida Juanjo
        if (damageCount == 0) 
        {
            healthImage.sprite = fullHealthSprite;
        }
        else if (damageCount == 1)
        {
            healthImage.sprite = midleHealthSprite;
        }
        else
        {
            FindObjectOfType<SceneController>().ChangeScene("GameOver");
        }
        */

        float health = actualPlayerHealth / maxPlayerHealth;

        //Se necesita la librería "UnityEngine.UI"
        //Acceso a la barra de vida --> Image
        //Me debe dar un valor entre 0 y 1, para ello se divide la vida actual entre el máximo 
        healthBar.fillAmount = health;

        //Acceso al número de vida --> TextMeshPro
        // - Utilizar ".ToString()" para convertir una variable a string
        // - Se puede añadir más texto utilizando el + y añadiendo otro string
        healthNumber.text = (health * 100).ToString() + " %";
    }
}
```

**Cómo funciona:**
- `using UnityEngine.UI` da acceso a `Image`; `using TMPro` a `TextMeshProUGUI` (la línea comentada `public Text healthNumber` es la alternativa con texto Legacy).
- `Start()` llena la vida al máximo.
- `UpdatePlayerHealth(float value)` es pública para que otros scripts la llamen: **suma** `value`, así que el daño se pasa en negativo y una curación en positivo. Si la vida llega a 0 la deja en 0 y, en esta versión, reinicia la partida cargando `"Gameplay"` a través del `SceneController` (que busca con `FindObjectOfType`).
- `UpdatePlayerUI()` se llama en cada `Update()`: calcula `health` entre 0 y 1 y lo asigna al `fillAmount` de `healthBar` (en la escena es `Heart - Mask`, así que los corazones de color se van tapando) y escribe el porcentaje en el texto con `ToString()` + `" %"`.
- Los campos `healthImage`, `fullHealthSprite`, `midleHealthSprite` y `damageCount` son de la variante "Diseño de vida Juanjo", comentada en esta versión.

> [!TIP] Alternativa (2024-25, proyecto `U3_Interfaz`): Game Over en la misma escena y vida por sprites
> En la primera versión del proyecto la muerte activa una pantalla de Game Over en lugar de recargar:
> ```csharp
>         if (actualPlayerHealth <= 0)
>         {
>             actualPlayerHealth = 0;
>             //GameOver
>             //Buscar y acceder directamente a SceneController y ejecutar el cambio de escena
>             // - El string "GameOver" debe ser exactamente igual que la escena
>             UIGameOverController gameOverScreen = FindObjectOfType<UIGameOverController>();
>             gameOverScreen.gameOverScreen.SetActive(true);
>             gameOverScreen.playerIsDead = true;
>         }
> ```
> Y está activo el "Diseño de vida Juanjo": cada golpe suma `damageCount++` en `UpdatePlayerHealth`, y `UpdatePlayerUI` cambia el sprite del corazón suelto según los golpes recibidos:
> ```csharp
>         //Diseño de vida Juanjo
>         if (damageCount == 0)
>         {
>             healthImage.sprite = fullHealthSprite;
>         }
>         else if (damageCount == 1)
>         {
>             healthImage.sprite = midleHealthSprite;
>         }
>         else
>         {
>             FindObjectOfType<SceneController>().ChangeScene("GameOver");
>         }
>         //
> ```
> Al tercer golpe se carga la escena `GameOver`. En esa versión `DamageController.damageValue` vale 33.33333, es decir, un tercio de la vida (un corazón de la máscara) por golpe.

#### `DamageController.cs`
Simula una fuente de daño: cada `doDamageTime` segundos quita `damageValue` al jugador.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class DamageController : MonoBehaviour
{
    public PlayerStats playerStats; //Acceso al Player para aplicarle daño

    public float damageValue;

    public float doDamageTime;
    private float doDamageTimeCoolDown;

    private void Update()
    {
        //Contador
        doDamageTimeCoolDown += Time.deltaTime;

        if( doDamageTimeCoolDown > doDamageTime)
        {
            //Dañar al player
            //Acceso al player y a su función "UpdatePlayerHealth" --> Le pasamos el daño
            playerStats.UpdatePlayerHealth(-damageValue);

            //Resetear contador
            doDamageTimeCoolDown = 0;
        }
    }
}
```

**Cómo funciona:** el contador acumula `Time.deltaTime` cada frame; al superar `doDamageTime` (2 s) llama a `playerStats.UpdatePlayerHealth(-damageValue)` (negativo = daño) y vuelve a 0. Con los valores de la escena (10 de daño cada 2 s) la vida se agota en unos 20 s. Como depende de `Time.deltaTime`, el daño se detiene durante la pausa.

#### `UIGameplayController.cs`
Abre y cierra el menú de pausa con Escape o con los botones.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class UIGameplayController : MonoBehaviour
{
    public GameObject pauseMenuScreen;
    //public AudioSource gameMusic;

    private void Start()
    {
        ClosePauseMenuScreen();
    }

    private void Update()
    {
        //Pulsar el botón escape para abrir o cerrar
        if (Input.GetKeyDown(KeyCode.Escape))
        {
            //Saber si "pauseMenuScreen" está abierto o cerrado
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

**Cómo funciona:**
- `Start()` cierra la pausa al empezar (y deja `timeScale` en 1, útil si se vuelve a la escena desde una pausa).
- En `Update()`, al pulsar Escape, `activeSelf` indica si la pantalla de pausa está abierta y se llama a la función contraria: un solo botón alterna el estado.
- `OpenPauseMenuScreen()` / `ClosePauseMenuScreen()` son públicas para poder llamarlas desde los botones (Resume cierra la pausa). Además de mostrar u ocultar la pantalla, ponen `Time.timeScale` a 0 o a 1. Las líneas comentadas de `gameMusic` bajaban el volumen de la música en pausa (en `U3_Interfaz` el campo sigue asignado en la escena).

> [!TIP] Ampliación del HUD (2025-26)
> En 2025-26 el mismo script también actualiza el HUD (monedas y vidas) en `LateUpdate()`, como explica la teoría:
> ```csharp
>     [Header("Player")]
>     public PlayerStats playerStats;
>     public TextMeshProUGUI coins;
>     public TextMeshProUGUI lifes;
> ```
> ```csharp
>     private void LateUpdate()
>     {
>         UpdatePlayerStats();
>     }
>
>
>     private void UpdatePlayerStats()
>     {
>         if(playerStats == null)
>         {
>             coins.text = "NP";
>             lifes.text = "NP";
>             return;
>         }
>         coins.text = playerStats.GetNumberOfCoins().ToString();
>         lifes.text = playerStats.respawnTimes.ToString();
>     }
> ```
> Si no hay `PlayerStats` asignado (en la escena `Gameplay` de 2025-26 el campo está vacío) muestra `"NP"` y sale con `return`, en lugar de lanzar un error. Los datos vienen de `PlayerStats` (2025-26), que aquí ya no toca la UI: guarda vida, monedas (`GetNumberOfCoins()`), `respawnTimes` y el checkpoint, y al quedarse sin respawns carga `"GameOver"`. El proyecto 2025-26 incluye además `PlayerMovement` y `PlayerAnimations` (plataformas 2D), que no están en ninguna escena y pertenecen a otros temas.

#### `UIGameOverController.cs`
Pantalla de Game Over dentro de la escena de juego que reinicia la partida pasado un tiempo. Versión de 2024-25 `U3_Interfaz` (idéntica en 2025-26); en `_v2` todo el cuerpo está comentado.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class UIGameOverController : MonoBehaviour
{
    public GameObject gameOverScreen;

    public float timeMax;
    public float timeCount;

    public bool playerIsDead;

    private void Start()
    {
        gameOverScreen.SetActive(false);
    }
    private void Update()
    {
        if (playerIsDead)
        {
            timeCount += Time.deltaTime;

            if (timeCount > timeMax)
            {
                FindObjectOfType<SceneController>().ChangeScene("Gameplay");
            }
        }
    }
}
```

**Cómo funciona:** `Start()` oculta la pantalla. Cuando `PlayerStats` detecta la muerte (variante anterior) activa `gameOverScreen` y pone `playerIsDead = true`; desde entonces `Update()` cuenta tiempo y, al superar `timeMax`, recarga `"Gameplay"`.

> [!NOTE] Ampliación
> En las escenas de 2024-25 este componente tiene `gameOverScreen` sin asignar y `timeMax = 0`, y en 2025-26 no está en ninguna escena: el script está preparado pero no conectado. Si se usa, hay que asignar la pantalla y un tiempo; con `gameOverScreen` vacío, `Start()` daría `NullReferenceException`. El `FindObjectOfType` dentro de `Update()` se ejecuta en cada frame tras morir; conviene buscar el `SceneController` una sola vez.

### Cómo funciona
```mermaid
flowchart LR
    A[MainMenuScreen<br/>TitleScreen activa] -->|Press here to start<br/>CloseTitleScreen| B[MainMenuScreen - Screen]
    B -->|Credits / Return<br/>SetCreditsScreenActive| B
    B -->|Start<br/>ChangeScene Gameplay| C[Gameplay]
    B -->|Exit<br/>CloseGame| X[Application.Quit]
    C -->|Escape / Resume<br/>timeScale 0 ↔ 1| C
    C -->|vida = 0<br/>PlayerStats| C
    C -->|Main Menu<br/>ChangeScene| A
    D[GameOver] -->|Restart / Main Menu| C
```

En la escena `Gameplay`, cada frame:
1. `DamageController.Update()` suma tiempo y, cada 2 s, llama a `PlayerStats.UpdatePlayerHealth(-10)`.
2. `PlayerStats.Update()` llama a `UpdatePlayerUI()`, que pasa la vida a `fillAmount` y al texto.
3. `UIGameplayController.Update()` comprueba Escape y abre o cierra la pausa. Con la pausa abierta (`timeScale = 0`) el contador de daño no avanza.
4. Al llegar a 0, `PlayerStats` recarga `Gameplay` (`_v2`) o, en la variante anterior, muestra la pantalla de Game Over / carga la escena `GameOver`.

## Variantes de otros cursos

### 2022-23 · `U3_Interface`: el código de las diapositivas
Es el proyecto del que salen las capturas de la presentación de programación. Escena `MainMenuScreen` con todos los elementos de la teoría (InputField, Toggle, Scroll View, Dropdown, Slider, máscara de corazones `Hearts`, un `PlayerCanvas` World Space con barras de vida y estamina sobre un Player 3D, Main Camera con `UICamera` hija). Escenas `GameplayScreen` y `GameOverScreen` vacías (solo cámara y luz).

`PlayerStats` solo guarda los datos y `UIGameplayManager` los pinta, con texto Legacy:

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerStats : MonoBehaviour
{
    public float playerHealth;
    public float playerHealthMax;




}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class UIGameplayManager : MonoBehaviour
{
    public PlayerStats playerStats;

    public Text playerHealthAmountUI;
    public Image playerHealthBarUI;

    private void LateUpdate()
    {
        UpdatePlayerStats();
    }

    private void UpdatePlayerStats()
    {
        playerHealthBarUI.fillAmount = playerStats.playerHealth / playerStats.playerHealthMax;

        playerHealthAmountUI.text = playerStats.playerHealth.ToString();
    }
}
```

`UpdatePlayerStats()` corre en `LateUpdate()`, después de que el resto de scripts haya cambiado la vida en `Update()`. En la escena el componente está añadido pero con las tres referencias vacías: hay que asignarlas para que funcione.

La pausa de las diapositivas, en un `GameManager` (no está en ninguna escena del proyecto):

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class GameManager : MonoBehaviour
{
    public void SetTimeScale(bool isGamePaused)
    {
        if (isGamePaused) Time.timeScale = 0;
        else Time.timeScale = 1;
    }
}
```

Y la función con parámetro que se llama desde un `OnClick()` pasándole la luz de la escena (en la escena, objeto `LightController`):

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LightController : MonoBehaviour
{

    //Función con parámetro -> Introducir el parámetro desde botón
    public void LightSwitcher(Light sceneLight)
    {
        sceneLight.enabled = !sceneLight.enabled;
    }

}
```

`!sceneLight.enabled` invierte el estado: el mismo botón enciende y apaga la luz. El `SceneController` de este proyecto llama a su método `SetLoadScene(string sceneName)`; `UIManager` es una clase vacía.

### 2021-22 · `U4_InterfazDeUnity`: pausa con toggle y vida con corazones
Escenas `MainMenu`, `Game` y `GameOver` (UI con texto Legacy). En `Game`: **Player** (Player, playerHealth = 100), **Enemy** (Enemy, damage = 10, minTime = 0.2, maxTime = 2), **GameManager** (GameManager con gameOverScene = "GameOver" y LoadSceneManager) y **UIGameManager** (player, pauseMenu → Pause Menu, playerHealthBar → LifeBar, playerHealthNum → Text, playerHearts → HeartsBar). Hay también una escena `Testing` con Slider, Scroll View, Scrollbar, InputField, Dropdown y Toggle.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class UIGameManager : MonoBehaviour
{
    public Player player;
    private int maxHealth;

    public GameObject pauseMenu;
    private bool setPauseMenu;

    public Image playerHealthBar;
    public Text playerHealthNum;

    public Image playerHearts;

    private void Start()
    {
        maxHealth = (int)player.playerHealth;
        pauseMenu.SetActive(false);
    }

    private void LateUpdate()
    {
        SetPlayerHealth();
        if (Input.GetKeyDown(KeyCode.Escape)) SetPauseMenu();
    }

    private void SetPlayerHealth()
    {
        //LifeBar
        playerHealthNum.text = (int)player.playerHealth + " %";
        playerHealthBar.fillAmount = player.playerHealth / maxHealth;
        
        //Hearts
        playerHearts.fillAmount = player.playerHealth/maxHealth;
    }

    public void SetPauseMenu()
    {
        setPauseMenu = !setPauseMenu;


        if (setPauseMenu)
        {
            Time.timeScale = 0;
            pauseMenu.SetActive(true);
        }
        else
        {
            Time.timeScale = 1;
            pauseMenu.SetActive(false);
        }
    }
}
```

- En `Start()` guarda la vida inicial como `maxHealth` (cast a `int`) y oculta la pausa.
- `SetPlayerHealth()` actualiza en `LateUpdate()` la barra, el texto (`(int)player.playerHealth + " %"`) y la fila de corazones `HeartsBar` con el mismo `fillAmount`: barra y corazones muestran la misma vida.
- `SetPauseMenu()` invierte un `bool` y según su valor pausa o reanuda. La tecla Escape llama a esta función y, al ser pública, también puede hacerlo el botón **Pause** de la escena.

El daño llega de un enemigo que ataca a intervalos aleatorios, y la muerte pasa por el `GameManager`:

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Enemy : MonoBehaviour
{
    public Player player;

    public int damage;

    private float timer;
    private float timeAttack;
    public float minTime, maxTime;

    private void Start()
    {
        timeAttack = Random.Range(minTime, maxTime);
    }
    private void Update()
    {
        Attack();
    }

    private void Attack()
    {
        timer += Time.deltaTime;
        if(timer > timeAttack)
        {
            player.Damage(damage);

            timeAttack = Random.Range(minTime, maxTime);
            timer = 0;
        }
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Player : MonoBehaviour
{
    private GameManager gameManager;

    public float playerHealth = 100;

    private void Awake()
    {
        gameManager = FindObjectOfType<GameManager>();
    }
    public void Damage(int damage)
    {
        playerHealth -= damage;

        if(playerHealth <= 0)
        {
            gameManager.GameOver();
        }
    }
}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;

public class GameManager : MonoBehaviour
{
    public Player player;
    public Enemy enemy;

    private LoadSceneManager sceneManager;
    public string gameOverScene;

    private void Awake()
    {
        sceneManager = FindObjectOfType<LoadSceneManager>();

        player = FindObjectOfType<Player>();
        enemy = FindObjectOfType<Enemy>();
    }

    public void GameOver()
    {
        sceneManager.LoadScene(gameOverScene);
    }
}
```

`Enemy` elige con `Random.Range(minTime, maxTime)` cuándo será el próximo ataque y llama a `player.Damage(damage)`. `Player.Damage` resta la vida y, si llega a 0, llama a `gameManager.GameOver()`, que carga la escena `gameOverScene` mediante `LoadSceneManager.LoadScene`. Las referencias se buscan una sola vez en `Awake()` con `FindObjectOfType`.

En el menú, `UIMenuManager` abre y cierra pantallas con una sola función (pasándole el panel por parámetro desde el `OnClick()`) y reproduce un sonido aleatorio:

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;

public class UIMenuManager : MonoBehaviour
{
    public int audioInt;
    public AudioSource audioA;
    public AudioSource audioB;
    public AudioSource audioC;

    public void SetMenuActive(GameObject menu)
    {
        menu.SetActive(!menu.activeSelf);
    }

    public void AudioPlay()
    {
        audioInt = Random.Range(0, 3);
        Debug.Log(audioInt);

        switch (audioInt)
        {
            case 0:
                audioA.Play();
                break;
            case 1:
                audioB.Play();
                break;
            case 2:
                audioC.Play();
                break;
        }
    }
}
```

`SetMenuActive(GameObject menu)` es la función que pide el ejercicio de la pantalla de créditos: `menu.SetActive(!menu.activeSelf)` alterna el panel recibido. `AudioPlay()` elige uno de los tres `AudioSource` con `Random.Range(0, 3)` (el máximo entero queda excluido).

### 2022-23 · `V2D_Interface`: menú con cámaras Cinemachine y UI en el mundo
Proyecto 3D en tercera persona con Cinemachine. Los scripts del jugador (`InputManager`, `PlayerLocomotion`, `PlayerManager`, `PlayerAnimator`) y `HazardDamage` son de movimiento y no se documentan aquí. `GameManager` solo fija `Application.targetFrameRate = 60` en `Awake()`. Lo propio de la interfaz:

**Clase base abstracta para los controladores de UI**, con acceso al EventSystem para seleccionar elementos por código (navegación con teclado/mando):

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;
using Cinemachine;

public abstract class UIManager : MonoBehaviour
{
    protected EventSystem eventSystem;
    protected CameraManager cameraManager;
    // Start is called before the first frame update
    protected virtual void Start()
    {
        eventSystem = FindObjectOfType<EventSystem>();
        cameraManager = FindObjectOfType<CameraManager>();
    }

    // Update is called once per frame
    protected virtual void LateUpdate()
    {
        
    }

    public void SelectButton(Button buttonSelected)
    {
        buttonSelected.Select();
    }
    public void SelectScrollbar(Scrollbar scrollbarSelected)
    {
        scrollbarSelected.Select();
    }
}
```

**Menú principal que hereda de `UIManager`.** En la escena `MainMenu`: UIController (UIMainMenu, selectMenu = [TitleScreenMenu, MainMenu, CreditsMenu]), CameraManager (UICameras = [TitleScreenCamera, MainMenuCamera, CreditsMenuCamera]) y EventSystem con First Selected → Start_Button.

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
public class UIMainMenu : UIManager
{
    public GameObject[] selectMenu;

    protected override void Start()
    {
        base.Start();
        SetMenu(0);

    }
    protected override void LateUpdate()
    {
        base.LateUpdate();

        if (Input.anyKey && selectMenu[0].activeSelf) 
        { 
            SetMenu(1);
            SelectButton(eventSystem.firstSelectedGameObject.GetComponent<Button>());
        }
    }
    public void SetMenu(int value)
    {
        for (int i = 0; i < selectMenu.Length; i++)
        {
            if(i == value)
            {
                selectMenu[i].SetActive(true);
            }
            else
            {
                selectMenu[i].SetActive(false);
            }
        }

        cameraManager.SetCameraPriority(value);
    }

}
```

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using Cinemachine;

public class CameraManager : MonoBehaviour
{
    public CinemachineVirtualCamera[] UICameras;

    public void SetCameraPriority(int camera)
    {
        for (int i = 0; i < UICameras.Length; i++)
        {
            if(i == camera)
            {
                UICameras[i].Priority = 10;
            }
            else
            {
                UICameras[i].Priority = 1;
            }
        }
    }
}
```

- `SetMenu(int value)` recorre el array y activa solo la pantalla con ese índice; a la vez da prioridad 10 a la cámara virtual del mismo índice y 1 al resto, así que Cinemachine mueve la cámara hacia esa pantalla. Al ser pública, los botones pueden llamar a `SetMenu` con el índice de la pantalla desde `OnClick()`.
- En `LateUpdate()`, si se pulsa cualquier tecla (`Input.anyKey`) estando en la TitleScreen, pasa al menú y selecciona el **First Selected** del EventSystem para que se pueda navegar sin ratón.
- `base.Start()` / `base.LateUpdate()` ejecutan primero el código de la clase padre (las búsquedas con `FindObjectOfType`).

**Stats y brújula que siguen al jugador** (escena `InGame`: PlayerUI con dos Canvas World Space hijos, `StatsTransform` con barras de vida/estamina y `CompassTransform` con mapa y texto "North"):

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class UIPlayerController : MonoBehaviour
{
    public Transform playerTransform;

    [Header("Player Stats")]
    public Transform statsTransform;
    public float smoothStatsRotation = 13;
    public Image playerHealthUI;
    public Image playerStaminaUI;

    [Header("Player Map")]
    public Transform compassTransform;

    private void LateUpdate()
    {
        FollowPlayer();
        UIRotation();
    }

    private void FollowPlayer()
    {
        transform.position = playerTransform.position;
    }

    private void UIRotation()
    {
        //Local camera forward
        Vector3 cameraDirection = Camera.main.transform.forward;
        cameraDirection.y = 0;
        Quaternion statsRotation = Quaternion.LookRotation(cameraDirection.normalized);
        statsTransform.rotation = Quaternion.Slerp(statsTransform.rotation, statsRotation, Time.deltaTime * smoothStatsRotation); ;

        //World forward
        Vector3 north = Vector3.forward;
        compassTransform.rotation = Quaternion.LookRotation(north);
    }
}
```

En `LateUpdate()` el objeto copia la posición del jugador; las barras giran suavemente (`Quaternion.Slerp`) hacia la dirección horizontal de la cámara para que siempre se lean de frente, y la brújula se orienta siempre hacia `Vector3.forward` (el norte del mundo). `playerHealthUI` y `playerStaminaUI` están declarados pero no se usan ni se asignan.

> [!NOTE] Ampliación
> `UIMainMenu` llama a `GetComponent<Button>()` en `LateUpdate()`, pero solo en el frame en que se sale de la TitleScreen, así que no tiene coste continuo.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Canvas | Área de trabajo de la UI; todos los elementos van dentro como hijos. Modos Screen Space - Overlay, Screen Space - Camera y World Space |
| EventSystem | Gestiona los eventos e inputs de la interfaz; First Selected marca el primer elemento de la navegación |
| Canvas Scaler | Escala la UI según píxeles, resolución o tamaño físico |
| Graphic Raycaster | Detecta qué elementos reciben el clic |
| RectTransform | Transform de la UI: posición, tamaño, anclajes y pivote. No se escala |
| Anclaje (Anchor) | Punto o zona del padre respecto a la que se posiciona y estira el elemento |
| Image Type | Simple, Sliced, Tiled o Filled (`fillAmount` de 0 a 1) |
| Mask | Componente que oculta la parte de los hijos que queda fuera de su imagen |
| TextMeshPro | Sistema de texto avanzado; por código se usa `TextMeshProUGUI.text` |
| OnClick() / EventTrigger | Eventos que ejecutan funciones públicas asignadas en el Inspector |
| SceneManager.LoadScene | Carga una escena por nombre (debe estar en Build Settings) |
| LateUpdate | Se ejecuta al final del frame; se usa para refrescar la UI |
| Time.timeScale | Escala del tiempo: 0 pausa, 1 velocidad normal |

## Errores comunes
- **Escalar elementos de UI** con Scale: hay que cambiar el tamaño desde el RectTransform y dejar la escala en 1.
- **Nombre de escena distinto** al del `string` pasado a `LoadScene`, o escena que no está en Build Settings: el cambio de escena falla. Los comentarios del código lo recalcan ("El string "GameOver" debe ser exactamente igual que la escena").
- **Orden de la Hierarchy:** un elemento colocado más arriba queda detrás; una pantalla que debe tapar a otra tiene que ir debajo.
- Olvidar `using UnityEngine.UI;` (o `using TMPro;`) al declarar `Image`, `Text` o `TextMeshProUGUI`.
- Dejar sin asignar las referencias del Inspector (`UIGameplayManager` en 2022-23, `UIGameOverController` en 2024-25): el script da `NullReferenceException`.

## Ejercicios
Del curso 2022-23 (diapositivas 37-39):
1. **Canvas:** crear un Canvas con paneles en Screen Space - Overlay; un segundo en Screen Space - Camera con una segunda cámara para la interfaz; y un tercero en World Space encima de un objeto 3D con barra de vida y estamina.
2. **Resoluciones:** adaptar un Canvas con paneles (Overlay o Camera) a FullHD, QHD y 4K sin que varíe demasiado.
3. Añadir botones (Start, Credits, Exit) y un título, y adaptarlos también a las tres resoluciones.
4. **Image:** crear un recuadro personalizado e integrarlo en Unity; una barra de vida con Fill Amount; una estamina circular con Fill Amount; y vidas con máscara.
5. **Button:** en la escena MainMenu, crear un Panel con el menú principal y los botones Start, Credits y Quit. Crear dos paneles más:
   - **TitleScreen:** título y un texto "Click here to Start"; convertir el texto en botón (componente Button) con `OnClick()`: TitleScreen → `SetActive(false)`.
   - **CreditsScreen:** crear un script con una función pública que active y desactive el objeto recibido por parámetro y asignarla al `OnClick()` pasándole el panel CreditsScreen.
