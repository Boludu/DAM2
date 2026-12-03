package model;

/**
 * Los límites del mundo y cómo rebotan los cuerpos contra ellos.
 * Lo escribe main (por el modelo) y lo leen los hilos de los sprites: volatile.
 * Con ancho o alto 0, no hay límite en ese eje.
 */
final class World {

    private volatile int width;
    private volatile int height;
    private volatile double bounce = 0.8;   // 1: rebota sin perder fuerza; 0: se queda pegado

    public void set(int width, int height, double bounce) {
        this.width = width;
        this.height = height;
        this.bounce = bounce;
    }

    public int width() { return this.width; }
    public int height() { return this.height; }
    public double bounce() { return this.bounce; }
}
