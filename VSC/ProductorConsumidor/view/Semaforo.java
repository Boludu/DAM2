package view;

import model.Light;
import presenter.IPresenter;

/** Hilo del semáforo: alterna ROJO (producen) y VERDE (consumen) y avisa al presenter. */
public class Semaforo extends Thread {
    private final IPresenter presenter;
    private final int redMs;
    private final int greenMs;
    private volatile boolean running = true;

    public Semaforo(IPresenter presenter, int redMs, int greenMs) {
        super("Semaforo");
        this.presenter = presenter;
        this.redMs = redMs;
        this.greenMs = greenMs;
        setDaemon(true);
    }

    @Override
    public void run() {
        Light current = Light.RED;
        while (running) {
            presenter.onLightChanged(current);
            try {
                Thread.sleep(current == Light.RED ? redMs : greenMs);
            } catch (InterruptedException e) {
                break;
            }
            current = current.opposite();
        }
    }

    /** Para el hilo y espera a que muera (join). */
    public void aturar() {
        running = false;
        interrupt();
        try {
            join();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
