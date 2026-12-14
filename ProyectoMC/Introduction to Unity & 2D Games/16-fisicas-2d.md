# 16 · Físicas 2D: Rigidbody y colisiones

> **Fuentes:** presentaciones `U06_Mecánicas/2024-25_Unidad 6_ Físicas 2D.pptx` y `U08_Mecánicas/2022-23_U8_Rigidbody.pptx` · sin proyecto Unity propio (los proyectos de mecánicas se documentan en [17](17-movimiento-jugador.md), [18](18-ia-enemigo.md) y [19](19-animacion.md))
> **Versiones:** base 2024-25 (la más reciente) · 2022-23: contenido idéntico (solo cambia el título de la unidad, «Unidad 8 Rigidbody I»)
> **Anterior:** [15 · Diseño de nivel](15-diseno-de-nivel.md) · **Siguiente:** [17 · Mecánicas: movimiento del jugador](17-movimiento-jugador.md)

## Objetivos
- Conocer qué ofrece el motor de físicas integrado de Unity (2D y 3D) y dónde se configura.
- Usar las layers y la Layer Collision Matrix para decidir qué objetos colisionan entre sí.
- Entender el componente Rigidbody 2D y sus propiedades en el Inspector.
- Distinguir los tres Body Type: Dynamic, Kinematic y Static.
- Mover y rotar un objeto con `velocity`, `AddForce()` y `AddTorque()` y elegir el `ForceMode` adecuado.

## Teoría

### El motor de físicas de Unity
Unity trae un motor de físicas integrado, tanto para 2D como para 3D. Sirve para:
- Calcular las fuerzas aplicadas a los objetos.
- Calcular las colisiones.
- Usar layers para filtrar qué interactúa con qué.

Componentes relacionados con las físicas:
- **Rigidbody** (3D) y **Rigidbody 2D**.
- **Colliders**.
- Especiales: Joints, Effectors, Cloth…

El motor se configura en **Edit > Project Settings > Physics 2D** (o **Physics** para 3D). En la captura de la presentación se ven los valores por defecto: `Gravity` (X 0, Y -9.81), `Default Material` (None), `Velocity Iterations` 8, `Position Iterations` 3, `Simulation Mode` Fixed Update, y al final la **Layer Collision Matrix**.

![Project Settings > Physics 2D con la Layer Collision Matrix](img/16/physics2d-settings.jpg)

> [!NOTE] Ampliación
> Como `Simulation Mode` está en Fixed Update, el motor avanza la simulación en el ciclo de `FixedUpdate`; por eso el código que aplica fuerzas o velocidades a un Rigidbody suele ir en `FixedUpdate()`.

### Layers
Las layers son una parte muy importante del motor de físicas:
- Permiten clasificar cada objeto por tipo de collider y configurar **con qué layers interactúa cada layer**.
- Son útiles para detectar colliders concretos sin afectar a otros objetos, o para evitar colisiones entre colliders del mismo tipo.
- La layer se elige en la parte superior del Inspector de cada GameObject. Desde el mismo desplegable, **Add Layer…** abre *Tags & Layers* para crear layers nuevas en los huecos `User Layer`.

| Selección de layer en el Inspector | Creación de layers (Tags & Layers) |
| --- | --- |
| ![Desplegable Layer del objeto Terrain con Ground seleccionado](img/16/seleccion-layer.jpg) | ![Tags & Layers con User Layer 3 = Ground y User Layer 6 = Item](img/16/add-layer.jpg) |

Ejemplo de la presentación: el objeto `Terrain` (un Sprite Shape) está en la layer **Ground** (User Layer 3) y se crea una layer nueva **Item** (User Layer 6). Después, en la Layer Collision Matrix de Physics 2D, la fila **Item** solo tiene marcadas las casillas de **Ground** e **Item**: los ítems chocan con el suelo y entre ellos, pero no con objetos de las demás layers (Default, UI, Water…).

### Rigidbody
El Rigidbody es el componente que hace que un GameObject sea controlado por el motor de físicas:
- Añade propiedades físicas al GameObject: el motor calcula su trayectoria y aplica el movimiento resultante en `transform.position`.
- **Collider compuesto**: todos los colliders de los hijos actúan como uno solo. El Rigidbody tiene que estar en el padre.
- **Detección de triggers y colisiones**: detecta otros objetos que interactúan con su collider.

La presentación muestra también el Rigidbody 3D (Mass, Drag, Angular Drag, Use Gravity, Is Kinematic, Interpolate, Collision Detection, Constraints) como referencia frente al 2D.

#### Propiedades del Rigidbody 2D

| Propiedad | Qué hace |
| --- | --- |
| Body Type | Tipo de Rigidbody (Dynamic, Kinematic, Static). |
| Material | Permite asignar un Physics Material 2D. |
| Simulated | Determina si el motor hace los cálculos para este cuerpo o no. |
| Use Auto Mass | Calcula la masa automáticamente. |
| Mass | Masa del objeto: cuanto más pesado, más fuerza hace falta para moverlo. |
| Linear Drag | Rozamiento: cuanto mayor, más cuesta moverlo. |
| Angular Drag | Rozamiento angular: cuanto mayor, más cuesta girarlo. |
| Gravity Scale | Multiplica la gravedad actual. |
| Collision Detection | Modifica la cantidad de cálculos que hace para detectar colisiones. |
| Sleeping Mode | Determina cuándo se actualiza el cálculo. |
| Interpolate | Suaviza el movimiento usando el frame anterior o el posterior. |
| Constraints | Congela la posición o la rotación en cada eje. |

En la captura del Rigidbody 2D Dynamic de la presentación los valores son: Mass 1, Linear Drag 0, Angular Drag 0.05, **Gravity Scale 0**, **Collision Detection Continuous**, **Sleeping Mode Never Sleep**, Interpolate None y **Freeze Rotation Z** marcado (para que el objeto no vuelque al chocar).

### Tipos de Rigidbody (Body Type)
Cada tipo se elige según el uso que se le da al objeto:

| Body Type | Movimiento | Interacción con otros Rigidbody | ¿Se puede mover con el Transform? |
| --- | --- | --- | --- |
| **Dynamic** | Basado en físicas | Afecta a otros y se ve afectado por ellos | No |
| **Kinematic** | Basado en Transform, con propiedades de Rigidbody | Afecta a otros pero no se ve afectado por ellos | Sí |
| **Static** | No se mueve | Afecta a otros pero no se ve afectado por ellos | — |

El Inspector cambia según el tipo: Kinematic oculta masa, drag y gravedad (y añade *Use Full Kinematic Contacts*); Static solo deja Material y Simulated.

| Dynamic | Kinematic | Static |
| --- | --- | --- |
| ![Rigidbody 2D Dynamic](img/16/rigidbody2d-dynamic.jpg) | ![Rigidbody 2D Kinematic](img/16/rigidbody2d-kinematic.jpg) | ![Rigidbody 2D Static](img/16/rigidbody2d-static.jpg) |

### Movimiento con Rigidbody: `velocity`
`Rigidbody.velocity` modifica directamente la velocidad que se aplica al objeto:
- Da más control sobre el movimiento, a cambio de perder realismo en las físicas.
- Es un `Vector3` (en `Rigidbody2D`, un `Vector2`).
- No hace falta multiplicar por `Time.deltaTime`: es una velocidad (unidades por segundo) que el motor integra por su cuenta.

Ejemplo de la presentación:

```csharp
//Ejemplo
Vector3 velocity = direction * speed;
Vector3 gravity = Vector3.up * fallingSpeed;

rb.velocity = velocity + gravity;
```

Se construye la velocidad horizontal a partir de una dirección y una rapidez, se le suma una componente vertical propia (`fallingSpeed`) y se asigna el resultado de golpe a `rb.velocity`. Como la velocidad se sobrescribe en cada llamada, la gravedad la controla el propio script (encaja con el `Gravity Scale 0` de la captura del Rigidbody 2D).

> [!NOTE] Ampliación
> En Unity 6 la propiedad de `Rigidbody2D` se llama `linearVelocity` (`velocity` queda obsoleta). Los proyectos del curso usan `velocity`.

### Desplazamiento con Rigidbody: `AddForce()`
`Rigidbody.AddForce()` aplica una fuerza en la dirección indicada. El segundo parámetro, `ForceMode`, cambia el tipo de fuerza: unas tienen en cuenta la masa y otras no, y unas son graduales y otras instantáneas.

```csharp
//Tienen en cuenta la masa
rb.AddForce(Vector3.up * verticalSpeed, ForceMode.Force); //Gradual force
rb.AddForce(Vector3.up * verticalSpeed, ForceMode.Impulse);//Instant force

//No tienen en cuenta la masa
rb.AddForce(Vector3.up * verticalSpeed, ForceMode.Acceleration);//Gradual force
rb.AddForce(Vector3.up * verticalSpeed, ForceMode.VelocityChange);//Instant force
```

| ForceMode | ¿Usa la masa? | Aplicación |
| --- | --- | --- |
| `Force` | Sí | Gradual |
| `Impulse` | Sí | Instantánea |
| `Acceleration` | No | Gradual |
| `VelocityChange` | No | Instantánea |

> [!NOTE] Ampliación
> Estos cuatro modos son del Rigidbody 3D (`ForceMode`). `Rigidbody2D.AddForce()` usa `ForceMode2D`, que solo tiene `Force` e `Impulse` (ambos tienen en cuenta la masa). Un salto típico en 2D es `AddForce(Vector2.up * jumpForce, ForceMode2D.Impulse)`.

### Rotación con Rigidbody: `AddTorque()`
`Rigidbody.AddTorque()` aplica una fuerza de rotación sobre el eje indicado. Acepta los mismos `ForceMode` con el mismo significado (con o sin masa, gradual o instantáneo):

```csharp
//Tienen en cuenta la masa
rb.AddTorque(Vector3.up * verticalSpeed, ForceMode.Force);//Gradual force
rb.AddTorque(Vector3.up * verticalSpeed, ForceMode.Impulse);//Instant force

//No tienen en cuenta la masa
rb.AddTorque(Vector3.up * verticalSpeed, ForceMode.Acceleration);//Gradual force
rb.AddTorque(Vector3.up * verticalSpeed, ForceMode.VelocityChange);//Instant force
```

> [!NOTE] Ampliación
> En 2D solo se gira sobre el eje Z, así que `Rigidbody2D.AddTorque()` recibe un `float` (positivo = antihorario) en lugar de un vector.

## Conceptos clave
| Concepto | Definición |
| --- | --- |
| Motor de físicas | Sistema integrado de Unity (2D y 3D) que calcula fuerzas y colisiones; se configura en Project Settings > Physics 2D. |
| Layer | Categoría de un GameObject que el motor usa para decidir con qué otras layers interactúa. |
| Layer Collision Matrix | Tabla de Physics 2D donde se marca qué pares de layers colisionan. |
| Rigidbody 2D | Componente que pone el GameObject bajo control del motor de físicas. |
| Collider compuesto | Los colliders de los hijos actúan como uno solo si el Rigidbody está en el padre. |
| Dynamic | Body Type movido por físicas; afecta y es afectado; no se mueve con el Transform. |
| Kinematic | Body Type movido por Transform; afecta a otros pero no es afectado. |
| Static | Body Type que no se mueve; afecta a otros pero no es afectado. |
| `velocity` | Velocidad del Rigidbody asignada directamente; más control, menos realismo, sin `Time.deltaTime`. |
| `AddForce()` / `AddTorque()` | Aplican una fuerza lineal o de rotación; el `ForceMode` decide si usa la masa y si es gradual o instantánea. |

## Errores comunes
- Mover con el Transform un objeto con Rigidbody **Dynamic**: la presentación indica que no se debe; para eso está el tipo Kinematic.
- Poner el Rigidbody en un hijo cuando se quiere un collider compuesto: tiene que estar en el padre.
- Multiplicar `velocity` por `Time.deltaTime`: no es necesario.
