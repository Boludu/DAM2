package model;

import java.awt.image.BufferedImage;

/**
 * Un sprite del modelo, con su propio hilo que hace dos cosas, las dos según el tiempo que pasa
 * (no según lo rápido que se pinte): cambiar de fotograma y mover el cuerpo (Kinematics).
 * No es pública: fuera del paquete model nadie la ve. El presentador pide sus datos al Model.
 */
class Sprite implements Runnable {

    private static final long TICK_MS = 5;        // cada cuánto despierta el hilo
    private static final double MAX_DT = 0.05;    // si el hilo se retrasa, no da saltos de más de 50 ms

    private final String name;
    private final BufferedImage[] frames;   // los fotogramas originales, sin ampliar
    private final Kinematics body;          // posición, velocidad y aceleración
    private final World world;              // los límites contra los que rebota

    private volatile int frameIndex;   // lo cambia el hilo del sprite
    private volatile int fps;          // lo cambia la rueda del ratón
    private volatile int scale;        // también lo cambia la rueda

    public Sprite(String name, BufferedImage[] frames, int scale, int fps, double x, double y,
                  double vx, double vy, double ax, double ay, World world) {
        this.name = name;
        this.frames = frames;
        this.scale = scale;
        this.fps = fps;
        this.body = new Kinematics(x, y, vx, vy, ax, ay);
        this.world = world;
    }

    public String name() { return this.name; }
    public BufferedImage frame() { return this.frames[this.frameIndex]; }
    public int scale() { return this.scale; }
    public int fps() { return this.fps; }
    public void setFps(int fps) { this.fps = fps; }
    public int x() { return (int) Math.round(this.body.x()); }
    public int y() { return (int) Math.round(this.body.y()); }

    /** Lo lleva a otro sitio (lo hace el arrastre). */
    public void moveTo(int x, int y) { this.body.moveTo(x, y); }

    /** El usuario lo coge: se para. */
    public void hold() { this.body.hold(); }

    /** El usuario lo suelta, lanzado con esa velocidad (px/s). */
    public void release(double vx, double vy) { this.body.release(vx, vy); }

    /** Cambia la escala sin mover el centro: la esquina se aleja (o se acerca) la mitad de lo que crece. */
    public void setScale(int scale) {
        int growth = scale - this.scale;
        this.body.shift(-this.frames[0].getWidth() * growth / 2.0, -this.frames[0].getHeight() * growth / 2.0);
        this.scale = scale;
    }

    public void start() {
        Thread thread = new Thread(this, "Sprite " + this.name);
        thread.setDaemon(true);   // no impide que la aplicación termine
        thread.start();
    }

    @Override
    public void run() {
        long previous = System.nanoTime();
        double pending = 0;   // fotogramas que tocaba avanzar y aún no se han avanzado

        while (true) {
            long now = System.nanoTime();
            double elapsed = (now - previous) / 1_000_000_000.0;
            previous = now;

            // 1. La animación: los fotogramas que tocan en ese tiempo.
            pending += elapsed * this.fps;
            while (pending >= 1) {
                this.frameIndex = (this.frameIndex + 1) % this.frames.length;
                pending--;
            }

            // 2. La física: avanza el cuerpo ese mismo tiempo.
            int scale = this.scale;
            this.body.step(Math.min(elapsed, MAX_DT),
                           this.frames[0].getWidth() * scale, this.frames[0].getHeight() * scale, this.world);

            try {
                Thread.sleep(TICK_MS);
            } catch (InterruptedException e) {
                return;
            }
        }
    }
}
