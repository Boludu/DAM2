package model;

import java.util.ArrayList;
import java.util.List;

import presenter.IPresenter;

/**
 * Guarda el stock (recurso compartido) y crea/arranca los hilos Producer y Consumer.
 * Su propio hilo (Simulation) hace start() de todos y join() hasta que acaban.
 */
public class Model implements IModel {
    private static final int POLL_MS = 50;

    private final IPresenter presenter;
    private Config cfg = new Config();
    private int[] stock = new int[0];
    private int produced, consumed;
    private volatile Light light = Light.RED;
    private final List<Thread> workers = new ArrayList<>();

    public Model(IPresenter presenter) {
        this.presenter = presenter;
    }

    @Override
    public void configure(Config config) {
        this.cfg = config;
        this.stock = new int[config.nTipusRecurs];
        this.produced = 0;
        this.consumed = 0;
    }

    @Override
    public void start() {
        workers.clear();
        for (int i = 0; i < cfg.nProductors; i++) {
            int type = cfg.tipusProductor == Config.TipusActor.ESPECIFIC ? i % cfg.nTipusRecurs : -1;
            workers.add(new Producer(this, "Productor-" + (i + 1), type, cfg.nTipusRecurs,
                    cfg.recursosAProduir, cfg.tempsProductor));
        }
        for (int i = 0; i < cfg.nConsumidors; i++) {
            int type = cfg.tipusConsumidor == Config.TipusActor.ESPECIFIC ? i % cfg.nTipusRecurs : -1;
            workers.add(new Consumer(this, "Consumidor-" + (i + 1), type, cfg.nTipusRecurs,
                    cfg.recursosAConsumir, cfg.tempsConsumidor));
        }
        Thread simulation = new Simulation();
        simulation.setDaemon(true);
        simulation.start();
    }

    @Override
    public void stop() {
        for (Thread t : workers) t.interrupt();
    }

    @Override
    public void setLight(Light l) {
        synchronized (this) {
            light = l;
            notifyAll(); // despierta a los que esperan el cambio de color
        }
    }

    // ------------------------------------------------------------------ producir

    @Override
    public void produce(int type, String who) throws InterruptedException {
        if (cfg.sincronitzacio) produceSync(type, who);
        else produceFree(type, who);
    }

    private void produceSync(int type, String who) throws InterruptedException {
        boolean useWait = !cfg.controlStock || cfg.modeStock == Config.ModeStock.WAIT_NOTIFY;
        while (true) {
            synchronized (this) {
                boolean lightOk = light == Light.RED;
                boolean stockOk = !cfg.controlStock || stock[type] < cfg.limitMax;
                if (lightOk && stockOk) {
                    stock[type]++;
                    produced++;
                    notifyAll();
                    publish(who + " produeix " + Config.RECURSOS[type]);
                    return;
                }
                if (useWait) {
                    wait();
                    continue;
                }
            }
            Thread.sleep(POLL_MS); // modo SLEEP: se duerme FUERA del monitor
        }
    }

    /** Sin sincronización: lectura-modificación-escritura no atómica => se pueden perder actualizaciones. */
    private void produceFree(int type, String who) throws InterruptedException {
        while (cfg.controlStock && stock[type] >= cfg.limitMax) Thread.sleep(POLL_MS);
        int v = stock[type];
        Thread.sleep(1); // amplía la ventana de la condición de carrera
        stock[type] = v + 1;
        produced++;
        publish(who + " produeix " + Config.RECURSOS[type]);
    }

    // ------------------------------------------------------------------ consumir

    @Override
    public void consume(int type, String who) throws InterruptedException {
        if (cfg.sincronitzacio) consumeSync(type, who);
        else consumeFree(type, who);
    }

    private void consumeSync(int type, String who) throws InterruptedException {
        boolean useWait = !cfg.controlStock || cfg.modeStock == Config.ModeStock.WAIT_NOTIFY;
        while (true) {
            synchronized (this) {
                boolean lightOk = light == Light.GREEN;
                boolean stockOk = !cfg.controlStock || stock[type] > cfg.limitMin;
                if (lightOk && stockOk) {
                    stock[type]--;
                    consumed++;
                    notifyAll();
                    publish(who + " consumeix " + Config.RECURSOS[type]);
                    return;
                }
                if (useWait) {
                    wait();
                    continue;
                }
            }
            Thread.sleep(POLL_MS);
        }
    }

    private void consumeFree(int type, String who) throws InterruptedException {
        while (cfg.controlStock && stock[type] <= cfg.limitMin) Thread.sleep(POLL_MS);
        int v = stock[type];
        Thread.sleep(1);
        stock[type] = v - 1;
        consumed++;
        publish(who + " consumeix " + Config.RECURSOS[type]);
    }

    private void publish(String event) {
        presenter.onStockChanged(stock.clone(), produced, consumed, event);
    }

    // ------------------------------------------------------------------ hilo del modelo

    private class Simulation extends Thread {
        Simulation() {
            super("Model-Simulation");
        }

        @Override
        public void run() {
            for (Thread t : workers) t.start();
            for (Thread t : workers) {
                boolean done = false;
                while (!done) {
                    try {
                        t.join(); // espera a que termine cada productor/consumidor
                        done = true;
                    } catch (InterruptedException e) {
                        Model.this.stop();
                    }
                }
            }
            presenter.onFinished();
        }
    }
}
