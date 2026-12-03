package Model;

/**
 * Consumidor: tarea que quita UNA cantidad del recurso y termina.
 * Se ejecuta en su propio hilo (lo crea MyModel). Si no hay suficiente, espera en cola.
 */
public class Consumer implements Runnable {
    private final int id;
    private final Resource resource;
    private final int amount;

    public Consumer(int id, Resource resource, int amount) {
        this.id = id;
        this.resource = resource;
        this.amount = amount;
    }

    @Override
    public void run() {
        try {
            resource.remove(id, amount);
            Thread.sleep(resource.getTimeConsumidor()); // simula tiempo de trabajo
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            resource.consumerFinished(id);
        }
    }
}
