package Model;

/**
 * Recurso compartido entre productores y consumidores.
 *
 * - quantity va siempre entre minQuantity y maxQuantity.
 * - add() y remove() son synchronized: solo un hilo a la vez toca el recurso.
 * - Si un hilo no puede entrar, hace wait() y se queda EN COLA.
 * - La cola es FIFO: cada hilo coge un turno (ticket) y solo entra cuando le toca.
 * - Lleva los contadores que muestra la vista y avisa al Listener de cada cambio.
 */
public class Resource {
    private int quantity;
    private volatile int maxQuantity;
    private volatile int minQuantity;
    private volatile int minProduceTime = 1000, maxProduceTime = 1000;
    private volatile int minConsumeTime = 1000, maxConsumeTime = 1000;
    private volatile String stockMode = "wait-notify all";

    // Turnos para garantizar orden FIFO
    private int producerTicket = 0, producerServing = 0;
    private int consumerTicket = 0, consumerServing = 0;

    // Contadores para la vista
    private int activeProducers = 0, waitingProducers = 0;
    private int activeConsumers = 0, waitingConsumers = 0;

    private volatile IModel.Listener listener;

    public Resource(int quantity, int maxQuantity, int minQuantity, int timeProductor, int timeConsumidor) {
        this.quantity = quantity;
        this.maxQuantity = maxQuantity;
        this.minQuantity = minQuantity;
    }

    public void setListener(IModel.Listener listener) {
        this.listener = listener;
    }

    public synchronized void configure(boolean stockControl, String stockMode, int minStock, int maxStock,
                                       int minProduceTime, int maxProduceTime,
                                       int minConsumeTime, int maxConsumeTime) {
        this.stockMode = stockMode;
        this.minQuantity = stockControl ? minStock : 0;
        this.maxQuantity = stockControl ? maxStock : Integer.MAX_VALUE / 4;
        this.minProduceTime = minProduceTime;
        this.maxProduceTime = maxProduceTime;
        this.minConsumeTime = minConsumeTime;
        this.maxConsumeTime = maxConsumeTime;
        quantity = Math.max(minQuantity, Math.min(quantity, maxQuantity));
        fireState();
        notifyAll();
    }

    public void logMessage(String message) { log(message); }

    // ------------------------------------------------- Ciclo de vida de hilos

    public synchronized void producerCreated(int id) {
        activeProducers++;
        log("Productor #" + id + " creado");
        fireState();
    }

    public synchronized void producerFinished(int id) {
        activeProducers--;
        log("Productor #" + id + " terminó");
        fireState();
    }

    public synchronized void consumerCreated(int id) {
        activeConsumers++;
        log("Consumidor #" + id + " creado");
        fireState();
    }

    public synchronized void consumerFinished(int id) {
        activeConsumers--;
        log("Consumidor #" + id + " terminó");
        fireState();
    }

    // --------------------------------------------------------- Operaciones

    // Producer llama a este método
    public void add(int producerId, int amount) throws InterruptedException {
        int ticket;
        synchronized (this) { ticket = producerTicket++; }
        boolean waiting = false;
        while (true) {
            synchronized (this) {
                if (canAdd(ticket, amount)) {
                    if (waiting) waitingProducers--;
                    quantity += amount;
                    producerServing++;
                    log("Productor #" + producerId + " añade " + amount + " -> total: " + quantity);
                    fireState();
                    notifyAll();
                    return;
                }
                if (!waiting) {
                    waiting = true;
                    waitingProducers++;
                    log("Productor #" + producerId + " en cola (recurso lleno)");
                    fireState();
                }
                if ("wait-notify all".equals(stockMode)) wait();
            }
            if ("sleep".equals(stockMode)) Thread.sleep(25);
        }
    }

    // Consumer llama a este método
    public void remove(int consumerId, int amount) throws InterruptedException {
        int ticket;
        synchronized (this) { ticket = consumerTicket++; }
        boolean waiting = false;
        while (true) {
            synchronized (this) {
                if (canRemove(ticket, amount)) {
                    if (waiting) waitingConsumers--;
                    quantity -= amount;
                    consumerServing++;
                    log("Consumidor #" + consumerId + " resta " + amount + " -> total: " + quantity);
                    fireState();
                    notifyAll();
                    return;
                }
                if (!waiting) {
                    waiting = true;
                    waitingConsumers++;
                    log("Consumidor #" + consumerId + " en cola (recurso insuficiente)");
                    fireState();
                }
                if ("wait-notify all".equals(stockMode)) wait();
            }
            if ("sleep".equals(stockMode)) Thread.sleep(25);
        }
    }

    // Solo entra si es su turno Y cabe
    private boolean canAdd(int ticket, int amount) {
        return ticket == producerServing && quantity + amount <= maxQuantity;
    }

    // Solo entra si es su turno Y hay suficiente
    private boolean canRemove(int ticket, int amount) {
        return ticket == consumerServing && quantity - amount >= minQuantity;
    }

    // ------------------------------------------------------------- Getters

    public synchronized int getQuantity() {
        return quantity;
    }

    public int getTimeProductor() {
        return minProduceTime + (int)(Math.random() * (maxProduceTime - minProduceTime + 1));
    }

    public int getTimeConsumidor() {
        return minConsumeTime + (int)(Math.random() * (maxConsumeTime - minConsumeTime + 1));
    }

    // ------------------------------------------------------------- Helpers

    /** Se llama siempre con el lock tomado (métodos synchronized), así el estado enviado es coherente. */
    private void fireState() {
        IModel.Listener l = listener;
        if (l != null) {
            l.onStateChanged(quantity, maxQuantity,
                    activeProducers, waitingProducers,
                    activeConsumers, waitingConsumers);
        }
    }

    private void log(String message) {
        IModel.Listener l = listener;
        if (l != null) {
            l.onLog(message);
        }
    }
}
