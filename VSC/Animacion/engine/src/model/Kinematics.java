package model;

/**
 * La física de un sprite: dónde está, cuánto se mueve (velocidad) y cómo cambia esa velocidad (aceleración).
 * Unidades: píxeles, segundos, píxeles/s y píxeles/s². No sabe de imágenes ni de hilos:
 * solo calcula. Cada paso aplica el método de Euler semi-implícito:
 *      velocidad += aceleración · dt
 *      posición  += velocidad · dt
 *
 * La escribe el hilo del sprite (step) y el de eventos (arrastre, lanzamiento) y la lee el de pintado:
 * todos sus métodos son synchronized, así nadie ve una posición a medio calcular.
 */
final class Kinematics {

    private static final double REST_SPEED = 30;   // rebote más lento que esto (px/s): se queda quieto

    private double x, y;      // posición de la esquina superior izquierda
    private double vx, vy;    // velocidad
    private double ax, ay;    // aceleración
    private boolean held;     // true mientras el usuario lo tiene cogido: no se mueve solo

    public Kinematics(double x, double y, double vx, double vy, double ax, double ay) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.ax = ax;
        this.ay = ay;
    }

    /**
     * Avanza dt segundos. width y height son el tamaño del sprite en pantalla (para el rebote);
     * world, los límites. Si el sprite toca un borde, lo coloca dentro e invierte esa velocidad, restando fuerza.
     */
    public synchronized void step(double dt, int width, int height, World world) {
        if (this.held) {
            return;
        }

        this.vx += this.ax * dt;
        this.vy += this.ay * dt;
        this.x += this.vx * dt;
        this.y += this.vy * dt;

        double bounce = world.bounce();
        int worldWidth = world.width();
        int worldHeight = world.height();

        if (worldWidth > 0) {
            if (this.x < 0) {
                this.x = 0;
                this.vx = this.rebound(this.vx, bounce);
            } else if (this.x + width > worldWidth) {
                this.x = worldWidth - width;
                this.vx = this.rebound(this.vx, bounce);
            }
        }
        if (worldHeight > 0) {
            if (this.y < 0) {
                this.y = 0;
                this.vy = this.rebound(this.vy, bounce);
            } else if (this.y + height > worldHeight) {
                this.y = worldHeight - height;
                this.vy = this.rebound(this.vy, bounce);
            }
        }
    }

    /** La velocidad tras chocar: al revés y más pequeña; si queda casi nula, 0 (así no tiembla en el suelo). */
    private double rebound(double velocity, double bounce) {
        double result = -velocity * bounce;
        if (Math.abs(result) < REST_SPEED) {
            return 0;
        }
        return result;
    }

    /** Lo coge el usuario: se para y deja de moverse hasta que lo suelte. */
    public synchronized void hold() {
        this.held = true;
        this.vx = 0;
        this.vy = 0;
    }

    /** Lo suelta el usuario con la velocidad que llevaba el ratón. */
    public synchronized void release(double vx, double vy) {
        this.vx = vx;
        this.vy = vy;
        this.held = false;
    }

    public synchronized void moveTo(double x, double y) {
        this.x = x;
        this.y = y;
    }

    public synchronized void shift(double dx, double dy) {
        this.x += dx;
        this.y += dy;
    }

    public synchronized double x() { return this.x; }
    public synchronized double y() { return this.y; }
    public synchronized double vx() { return this.vx; }
    public synchronized double vy() { return this.vy; }
    public synchronized double ax() { return this.ax; }
    public synchronized double ay() { return this.ay; }
}
