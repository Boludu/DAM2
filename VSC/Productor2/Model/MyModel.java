package Model;

import java.util.concurrent.atomic.AtomicInteger;

/**
 * Modelo: lo que usa el Presenter.
 * Crea el recurso y lanza un hilo NUEVO por cada productor / consumidor pedido.
 */
public class MyModel implements IModel {

    private static final int INITIAL_QUANTITY = 0;
    private final Resource resource = new Resource(INITIAL_QUANTITY, 10, 0, 1000, 1000);
    private final AtomicInteger producerIds = new AtomicInteger();
    private final AtomicInteger consumerIds = new AtomicInteger();
    private volatile int minProduced = 2, maxProduced = 2, minConsumed = 2, maxConsumed = 2;
    private volatile boolean productionVariable, consumptionVariable;
    private volatile int resourceTypes = 1;

    @Override
    public void setListener(Listener listener) {
        resource.setListener(listener);
    }

    @Override
    public void addTo() {
        int id = producerIds.incrementAndGet();
        resource.producerCreated(id);
        int amount = productionVariable ? random(minProduced, maxProduced) : minProduced;
        startThread(new Producer(id, resource, amount), "Productor-" + id);
    }

    @Override
    public void removeFrom() {
        int id = consumerIds.incrementAndGet();
        resource.consumerCreated(id);
        int amount = consumptionVariable ? random(minConsumed, maxConsumed) : minConsumed;
        startThread(new Consumer(id, resource, amount), "Consumidor-" + id);
    }

    @Override
    public void applySettings(int producers, int consumers, int resourceTypes,
                              int minProduceTime, int maxProduceTime, int minConsumeTime, int maxConsumeTime,
                              boolean unlimitedProduced, int minProduced, int maxProduced,
                              boolean unlimitedConsumed, int minConsumed, int maxConsumed,
                              boolean stockControl, String stockMode, int minStock, int maxStock,
                              boolean synchronizedOperations, String consumptionMode, String productionMode) {
        this.minProduced = minProduced; this.maxProduced = maxProduced;
        this.minConsumed = minConsumed; this.maxConsumed = maxConsumed;
        this.productionVariable = "variable".equals(productionMode);
        this.consumptionVariable = "variable".equals(consumptionMode);
        this.resourceTypes = resourceTypes;
        resource.configure(stockControl, stockMode, minStock, maxStock,
                minProduceTime, maxProduceTime, minConsumeTime, maxConsumeTime);
        for (int i = 0; i < producers; i++) addTo();
        for (int i = 0; i < consumers; i++) removeFrom();
        resource.logMessage("Configuración aplicada (" + this.resourceTypes + " tipo(s) de recurso)");
    }

    private int random(int min, int max) { return min + (int) (Math.random() * (max - min + 1)); }

    private void startThread(Runnable task, String name) {
        Thread t = new Thread(task, name);
        t.setDaemon(true); // no impide que la aplicación se cierre
        t.start();
    }
}
