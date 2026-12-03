package Model;

/**
 * Productor: tarea que añade UNA cantidad al recurso y termina.
 * Se ejecuta en su propio hilo (lo crea MyModel). Si el recurso está lleno, espera en cola.
 */
public class Producer implements Runnable {
    private final int id;
    private final Resource resource;
    private final int amount;

    public Producer(int id, Resource resource, int amount) {
        this.id = id;
        this.resource = resource;
        this.amount = amount;
    }

    @Override
    public void run() {
        try {
            Thread.sleep(resource.getTimeProductor()); // simula tiempo de trabajo
            resource.add(id, amount);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            resource.producerFinished(id);
        }
    }
}
