package model;

/** Estado del semáforo. ROJO = producen los productores, VERDE = consumen los consumidores. */
public enum Light {
    RED, GREEN;

    public Light opposite() {
        return this == RED ? GREEN : RED;
    }
}
