# 03 · Componentes de Unity

> **Fuentes:** presentación `U02_Componentes de Unity y Scripts/2025-26_Unidad 2_ Componentes de Unity.pptx` · guion del profesor `U02_Componentes de Unity y Scripts/2025-26_U02_Componentes de Unity y Scripts_v2.docx` (solo la parte «Componentes», apartados 2.1.1–2.1.4) · presentación `U03_Programación/2021-22_Unidad 3_InterfazUnity_Componentes.pdf` (solo la parte «Componentes», diapositivas 13–15) · sin proyecto Unity
> **Versiones:** base 2025-26 (presentación más completa: GameObject, Transform, Rigidbody, Colliders, Camera, Light) · añadido del guion 2025-26 (docx): definición y estructura de los componentes, propiedades ampliadas de Rigidbody, Colliders, Camera y Light, componentes secundarios (Particle System, Audio Source, postprocesado) y activar/desactivar componentes · añadido de 2021-22: acceso a los componentes desde código (`transform.`, `camera.`, `rb.`) y mensajes `OnTriggerEnter` / `OnCollisionEnter`
> **Anterior:** [02 · Introducción a Unity (el editor)](02-introduccion-unity.md) · **Siguiente:** [04 · Introducción al Game Feel](04-game-feel.md)

> [!NOTE]
> Este tema no tiene proyecto Unity ni scripts: es teoría sobre el Inspector y los componentes. Las referencias a código proceden de las capturas de la presentación de 2021-22. La parte «Scripts» del guion 2025-26 se trata en [05 · Programación básica](05-programacion-basica.md) y [06 · Inputs y GetComponent](06-inputs-getcomponent.md).

## Objetivos
- Entender qué es un componente, por qué Unity se basa en ellos y cómo se añaden, configuran, activan, resetean o borran desde el Inspector.
- Conocer la información que todo GameObject tiene por definición (nombre, icono, activo, Tag, Layer, Prefab) y el Transform.
- Configurar un Rigidbody (3D) o Rigidbody 2D y los Colliders, incluido el modo Is Trigger.
- Conocer los ajustes principales de los componentes Camera y Light.
- Conocer los componentes secundarios: Particle System, Audio Source y postprocesado.
- Saber que cada componente es accesible desde un script y qué ocurre al desactivarlo.

## Teoría

### Qué es un componente
Un componente de Unity es **un comportamiento que se puede añadir a un objeto**. Ese comportamiento:
- Es **configurable desde el Inspector**: sus variables modifican y condicionan el comportamiento.
- Se **ejecuta automáticamente**.
- Se puede **combinar** con otros componentes.
- Es **accesible por programación**.

El guion de 2025-26 lo define como **una unidad funcional que define el comportamiento, aspecto o interacción de un objeto** dentro de la escena. Todo objeto en Unity es un GameObject, y su comportamiento final depende de los componentes que se le asocien.

**Estructura base** (guion 2025-26):
- **GameObject**: contenedor que agrupa componentes. Por sí mismo no realiza ninguna acción.
- **Transform**: componente obligatorio que define la posición, rotación y escala del objeto en el espacio 3D o 2D.
- Cualquier otro comportamiento (físicas, renderizado, audio…) se añade mediante componentes adicionales.

| Elemento | Contenido |
| --- | --- |
| GameObject | Información del objeto: nombre, icono, activo… |
| Transform | Posición, rotación y escala dentro de la escena |

![Inspector de un GameObject con Transform y Rigidbody](img/03/gameobject-transform.png)

**Características clave**:
- Se añaden con el botón **Add Component** del Inspector, donde se puede buscar un componente concreto (por ejemplo, escribiendo «collider» aparecen Box Collider, Box Collider 2D, Capsule Collider, Mesh Collider, Wheel Collider…). Se pueden añadir varios a la vez.
- Pueden **coexistir varios componentes** en un mismo objeto.
- Se pueden **activar, desactivar, duplicar, resetear o eliminar** sin alterar el resto del objeto. La casilla junto al nombre activa/desactiva; el menú del componente (los tres puntos) permite resetear o borrar (Remove Component).
- Sus propiedades están **serializadas**: Unity guarda su estado en la escena o en el prefab.
- **Interactúan entre sí**: por ejemplo, un Collider requiere un Rigidbody para detectar colisiones dinámicas.
- Algunos son **obligatorios o dependientes**: por ejemplo, un MeshRenderer necesita un MeshFilter.

**Importancia** (guion 2025-26): el sistema basado en componentes permite una **arquitectura modular y extensible**, en la que cada funcionalidad está aislada. Esto mejora la reutilización, el mantenimiento y la composición visual de comportamientos sin necesidad de programar.

### GameObject
La cabecera del Inspector muestra los datos del propio GameObject:
- **Casilla de activo** (`SetActive`): activa o desactiva el objeto entero (ver [Activar y desactivar componentes](#activar-y-desactivar-componentes)).
- **Nombre** del objeto.
- **Icono**: permite añadir gizmos para localizar mejor el objeto en la escena.
- **Tag**: etiqueta el objeto para identificarlo y diferenciarlo de otros.
- **Layer**: indica la capa física o de renderizado.
  - Físicas: determina qué tipos de colisiones se producen.
  - Renderizado: organiza las capas de render.
- Se pueden crear más Tags y Layers en **Tags & Layers**.
- **Prefab** (si el objeto es una instancia de un prefab), con sus funciones:
  - *Prefab*: permite sustituir el prefab por otro.
  - *Override*: permite actualizar el prefab guardado con los cambios hechos en la instancia (si se desea).

### Transform
Muestra y modifica la **posición, rotación y escala** del objeto en la escena. Es obligatorio y es el componente más importante para el movimiento y las físicas:
- En programación se accede a él para aplicar el movimiento deseado.
- Las físicas, igual que la programación, aplican el cálculo realizado sobre el Transform.

En la captura de 2021-22 se ve cómo, desde un script, al escribir `transform.` el autocompletado ofrece sus propiedades (`position`, `rotation`, `parent`, `root`, `right`, `lossyScale`, `name`, `tag`…); `position` aparece como `Vector3 Transform.position { get; set; }`, «la posición en el espacio del mundo del Transform». El ejemplo de la captura es una cámara con Transform en Position (0, 3, -10).

![Transform y Camera accesibles desde código (2021-22)](img/03/camara-transform-codigo-2021.png)

### Rigidbody
El Rigidbody **añade propiedades físicas** al objeto: le da la capacidad de interactuar con el motor de físicas de Unity. Su función es aplicar dinámicas físicas: gravedad, colisiones, fuerza, torque y movimiento basado en la simulación. Las físicas de Unity se dividen en **3D** (`Rigidbody`) y **2D** (`Rigidbody 2D`); son sistemas separados.

| Ajuste | Para qué sirve |
| --- | --- |
| Use Gravity (3D) / Gravity Scale (2D) | Activa y desactiva (o escala) la gravedad global del motor |
| Is Kinematic (3D) / Body Type (2D) | Define si el objeto responde a las fuerzas o se controla manualmente (cómo le afectan las colisiones) |
| Constraints | Bloquea la traslación o la rotación en ejes concretos (por ejemplo, congelar la rotación Z) |
| Mass, Drag, Angular Drag | Determinan la resistencia a la aceleración y a la rotación |
| Collision Detection | Precisión de la detección: Discrete (por defecto), Continuous, Continuous Dynamic |
| Interpolate | Suaviza el movimiento entre fotogramas para evitar vibraciones visuales |

Consideraciones (guion 2025-26):
- Sin Rigidbody, las colisiones entre colliders son estáticas y no reaccionan físicamente.
- En 2D, **Body Type** puede ser **Static**, **Dynamic** o **Kinematic**, lo que controla su comportamiento físico.

Valores por defecto que muestran las capturas:
- **Rigidbody (3D)**: Mass 1, Drag 0, Angular Drag 0.05, Use Gravity activado, Is Kinematic desactivado, Interpolate None, Collision Detection Discrete.
- **Rigidbody 2D**: Body Type Dynamic, Simulated activado, Mass 1, Linear Drag 0, Angular Drag 0.05, Gravity Scale 1, Collision Detection Discrete, Sleeping Mode Start Awake, Interpolate None.

| Rigidbody 3D | Rigidbody 2D |
| --- | --- |
| ![Rigidbody 3D](img/03/rigidbody-3d.png) | ![Rigidbody 2D](img/03/rigidbody-2d.png) |

Desde código (curso 2021-22), una variable `Rigidbody rb;` da acceso a métodos como `AddForce`, `AddExplosionForce`, `AddForceAtPosition`, `AddRelativeForce`, `AddRelativeTorque` o `AddTorque`.

### Colliders
Los colliders **añaden una forma física** con la que el motor de físicas puede interactuar: definen el **volumen de colisión** del objeto, la forma geométrica que el motor usa para detectar interacciones físicas.

Tipos principales:

| 3D | 2D |
| --- | --- |
| Box Collider, Sphere Collider, Capsule Collider, Mesh Collider | Box Collider 2D, Circle Collider 2D, Capsule Collider 2D, Polygon Collider 2D, Edge Collider 2D |

Las formas básicas se ajustan desde el Inspector:

| Propiedad | Para qué sirve |
| --- | --- |
| Is Trigger | Convierte el collider en un volumen detector («área de detección»): los objetos lo atraviesan sin colisión física y él los identifica |
| Material | Define el coeficiente de fricción y rebote mediante un **Physic Material** |
| Center / Size / Radius (Offset en 2D) | Ajustan la posición (pivote) y las dimensiones del volumen dentro del objeto |
| Contact Offset | Distancia mínima antes de detectar la colisión; evita vibraciones |

![Box Collider en el Inspector](img/03/box-collider.png)

Casos de uso (guion 2025-26):
- Los **colliders simples optimizan el rendimiento**.
- El **Mesh Collider** usa la forma de una malla y permite colisiones complejas, pero penaliza el rendimiento y **requiere Convex** para cuerpos dinámicos.
- **Combinando colliders primitivos** se puede aproximar el volumen real de un modelo con bajo coste computacional.

#### Mensajes de colisión y trigger
Desde código (curso 2021-22) se reacciona a esos contactos con los mensajes de Unity:

```csharp
private void OnTriggerEnter(Collider other)
{

}
```

```csharp
private void OnCollisionEnter(Collision collision)
{

}
```

La captura muestra que el autocompletado ofrece también sus variantes (`OnTriggerExit`, `OnTriggerStay`, `OnTriggerEnter2D`, `OnTriggerExit2D`, `OnTriggerStay2D`, `OnCollisionExit`, `OnCollisionStay`, `OnCollisionEnter2D`…). Las versiones `2D` son solo para físicas 2D.

Relacionándolo con el guion 2025-26: `OnTriggerEnter` corresponde a un collider con **Is Trigger** (volumen detector que no genera colisión física) y `OnCollisionEnter` a una colisión física entre colliders sólidos. En ambos casos hace falta un **Rigidbody**: según el guion, un Collider requiere un Rigidbody para detectar colisiones dinámicas, y sin él las colisiones son estáticas y no reaccionan físicamente.

![Colliders, Rigidbody 2D y mensajes de colisión (2021-22)](img/03/collider-rigidbody-codigo-2021.png)

### Camera
El componente Camera **renderiza la escena**: determina qué se renderiza, desde qué punto de vista y cómo, convirtiendo la escena tridimensional en una proyección 2D visible en pantalla.

| Ajuste | Para qué sirve |
| --- | --- |
| Clear Flags | Cómo se limpia el fondo: Skybox, Solid Color, Depth Only, Don't Clear |
| Culling Mask | Selecciona qué Layers se renderizan |
| Projection | Tipo de proyección: Perspective u Orthographic |
| Field of View (FOV) | Ángulo de visión vertical en grados |
| Clipping Planes | Distancias Near/Far entre las que se renderiza el contenido |
| Depth | Orden de render entre cámaras |
| Target Display / Viewport Rect | Permiten mostrar varias cámaras en diferentes zonas de la pantalla |

![Componente Camera](img/03/camera.png)

La diferencia entre las dos proyecciones: en **perspectiva** el volumen visible entre el *near clip plane* y el *far clip plane* es una pirámide truncada y los objetos lejanos se ven más pequeños; en **ortográfica** el volumen es una caja y los objetos mantienen su tamaño sin importar la distancia.

![Proyección en perspectiva y ortográfica](img/03/proyeccion-camara.png)

**Audio Listener**: junto a la cámara suele estar este componente, que registra (captura) el audio activo de la escena. Cada escena debe incluir al menos una cámara con Audio Listener.

Usos avanzados:
- **Varias cámaras a la vez**: una para el juego y otra para la interfaz, o para dividir la vista (minimapa, espejo, interfaz).
- **Postprocesado**: efectos de color, desenfoque o bloom (ver [Efectos y postprocesado](#efectos-y-postprocesado)).
- **Render Textures**: renderizar una cámara a una textura (pantallas dentro del juego o reflejos).

Igual que con el Transform, en 2021-22 se muestra que una variable `Camera camera;` da acceso por código a sus propiedades (`activeTexture`, `aspect`, `backgroundColor`…).

### Light
El componente Light **aplica efectos de iluminación** a la escena y genera sombras, lo que afecta tanto a los materiales como a la percepción espacial.

| Tipo | Comportamiento |
| --- | --- |
| Directional | Simula una fuente de luz lejana (como el sol). Afecta a toda la escena sin atenuación |
| Point | Emite luz en todas direcciones desde un punto central |
| Spot | Proyecta luz en forma de cono con ángulo y distancia definidos |
| Area | Iluminación difusa sobre una superficie (solo en renderizado estático, *baked*) |
| 2D Light (URP) | Específica para entornos 2D, con iluminación por normales; es un paquete aparte |

| Ajuste | Para qué sirve |
| --- | --- |
| Color | Tonalidad de la luz |
| Intensity | Fuerza de emisión luminosa |
| Range / Spot Angle | Alcance y apertura del haz (forma de la luz) |
| Shadow Type | Tipo de sombras: Hard, Soft, None |
| Cookie | Textura que modula la forma del haz de luz |
| Render Mode | Prioridad de cálculo: Auto, Important, Not Important |

| Inspector | Tipos de luz |
| --- | --- |
| ![Componente Light](img/03/light.png) | ![Point, Spot, Directional y Area](img/03/tipos-luz.png) |

Consideraciones (guion 2025-26):
- Las luces direccionales impactan en toda la escena, por lo que debe limitarse su número.
- Las luces con sombras activas incrementan el coste de render.
- Unity permite combinar **baked lights** (precocinadas) y **realtime lights** (en tiempo real) según el render pipeline.

### Componentes secundarios
El guion 2025-26 añade tres familias de componentes de uso frecuente: partículas, audio y efectos.

#### Particle System
Simula fenómenos naturales o visuales dinámicos mediante la emisión de partículas animadas.

| Parámetro | Para qué sirve |
| --- | --- |
| Emission | Tasa de generación de partículas (por tiempo o por evento) |
| Shape | Forma y volumen desde donde se emiten (cono, esfera, caja, malla) |
| Lifetime / Speed / Size | Duración, velocidad inicial y tamaño de las partículas |
| Renderer | Material y modo de render (billboard, malla…) |
| Simulation Space | Si las partículas se mueven en espacio local o global |
| Modules | Añaden rotación, colisión, luces, ruido o subemisores |

Consideraciones:
- Se pueden activar y detener en tiempo real sin destruir el sistema.
- Las partículas pueden interactuar con colliders si se activa el módulo **Collision**.
- Se optimiza usando *prewarm*, *limit velocity over lifetime* y *GPU instancing*.

#### Audio Source
Gestiona la reproducción de sonidos o música ambiental (lo que se oye llega al Audio Listener de la cámara).

| Propiedad | Para qué sirve |
| --- | --- |
| AudioClip | Archivo de sonido asignado |
| Volume / Pitch | Volumen y tono |
| Spatial Blend | Mezcla entre sonido 2D (global) y 3D (posicional) |
| Loop / Play On Awake | Reproducción continua o automática al inicio |
| Min/Max Distance | Atenuación del volumen en función de la distancia |
| 3D Sound Settings | Curva de caída y dispersión espacial |

Usos: efectos de sonido sincronizados con animaciones, música de fondo ambiental y sonidos dinámicos controlados por eventos del juego.

#### Efectos y postprocesado
Los componentes de postprocesado (**Post-Process Volume** o **Volume Profile**) aplican efectos visuales sobre la imagen final.

| Efecto | Qué hace |
| --- | --- |
| Bloom | Realce de brillos |
| Vignette | Oscurecimiento de bordes |
| Depth of Field | Desenfoque de profundidad |
| Chromatic Aberration | Distorsión de color en los bordes |
| Color Grading | Ajuste de tono, exposición y contraste |
| Motion Blur | Desenfoque por movimiento |

Integración: se aplican a nivel de cámara o de volumen; se procesan según la pipeline (**Built-in, URP, HDRP**) y pueden combinarse con shaders personalizados.

### Activar y desactivar componentes
Según el guion 2025-26:
- **Casilla del Inspector**: cada componente tiene una casilla de habilitación. Si está desmarcada, el componente **no ejecuta su funcionalidad, pero conserva sus valores**. Útil para pruebas, optimización o comportamiento condicional.
- **`SetActive(true/false)`** (GameObject): activa o desactiva el **objeto completo, incluidos sus componentes e hijos**. Un objeto inactivo no se renderiza ni ejecuta actualizaciones, pero sigue existiendo en la jerarquía.
- **Reset Component** devuelve el componente a sus valores predeterminados; **Remove Component** lo elimina completamente del objeto.
- **Ejecución**: desactivar un componente detiene sus callbacks del ciclo de vida (`Update`, `FixedUpdate`, `OnTrigger`…), lo que afecta al rendimiento y al comportamiento global del juego.

Usos prácticos:
- Desactivar colisiones temporalmente durante animaciones.
- Apagar luces o partículas en determinadas fases.
- Activar efectos o sonidos condicionales por eventos.
- Gestionar visibilidad y optimización mediante *object pooling*.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Componente | Unidad funcional que se añade a un GameObject; configurable desde el Inspector, serializada y accesible por código |
| GameObject | Contenedor de componentes; guarda nombre, icono, activo, Tag, Layer, Prefab |
| Add Component | Botón del Inspector para buscar y añadir componentes |
| Tag / Layer | Etiqueta para identificar objetos / capa física (qué colisiona) o de renderizado |
| Override | Aplica al prefab guardado los cambios de una instancia |
| Transform | Componente obligatorio: posición, rotación y escala; base del movimiento y las físicas |
| Rigidbody / Rigidbody 2D | Añade propiedades físicas (gravedad, masa, kinematic/Body Type, constraints, Collision Detection) |
| Collider / Is Trigger | Volumen de colisión del objeto; como trigger es un volumen detector atravesable |
| Physic Material | Define fricción y rebote de un collider |
| Camera / Audio Listener | Renderiza la escena / captura el audio de la escena |
| Light | Ilumina la escena (Directional, Point, Spot, Area, 2D Light); baked o realtime |
| Particle System / Audio Source | Emisión de partículas / reproducción de sonido |
| Volume Profile | Postprocesado (Bloom, Vignette, Depth of Field…) según la pipeline |
| SetActive | Activa o desactiva el GameObject entero con sus componentes e hijos |
