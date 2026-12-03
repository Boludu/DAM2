# Mini game engine en Java (MVP + hilos)

Arquitectura (como el ejemplo):

- **view/** pinta (hilo `Render` con doble búfer) y escucha el ratón (hilo de eventos de Swing).
- **presenter/** reparte: pide los gráficos al modelo y se los da a la vista; aplica las reglas (límites de fps, escala, velocidad de lanzamiento, máximo de sprites).
- **model/** calcula. Cada `Sprite` tiene su hilo, que anima los fotogramas y mueve el cuerpo:
  - `Kinematics`: posición, velocidad y aceleración (Euler semi-implícito, px, s, px/s, px/s²) y rebote.
  - `World`: tamaño del mundo y coeficiente de rebote.
- **contract/** las interfaces entre capas.

Controles: rueda sobre un sprite = escala; rueda sobre el HUD = fps; arrastrar = mover (al soltar, se lanza con la velocidad del ratón); Ctrl+clic = pato nuevo (con gravedad).

Configuración en `main/SpriteAnimation.java` (velocidad y aceleración iniciales de cada sprite, rebote, límites).

Compilar y ejecutar (JDK 17+): `./build.sh && ./run.sh` (en Windows: `javac -d out (todos los .java)`, copiar `resources/*` a `out/` y `java -cp out main.SpriteAnimation`).
