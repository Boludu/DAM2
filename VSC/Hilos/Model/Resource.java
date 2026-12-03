package Model;
public class Resource {
    private int quantity;
    private int maxQuantity = 10; // cantidad máxima que puede tener el recurso
    private int minQuantity = 0;  // cantidad mínima que puede tener el recurso
    private int timeProductor;
    private int timeConsumidor;

    public Resource(int quantity, int maxQuantity, int minQuantity, int timeProductor, int timeConsumidor) {
        this.quantity = quantity;
        this.maxQuantity = maxQuantity; // cantidad máxima que puede tener el recurso
        this.minQuantity = minQuantity;  // cantidad mínima que puede tener el recurso
        this.timeProductor = timeProductor;
        this.timeConsumidor = timeConsumidor;
    }

    // Producer llama a este método
    public synchronized void add(int amount) {
        quantity += amount;
        System.out.println(Thread.currentThread().getName()
                + " añade " + amount + " -> total: " + quantity);
        notifyAll(); // avisa a los clientes que esperan
    }

    // Client llama a este método
    public synchronized void remove(int amount) throws InterruptedException {
        while (quantity < amount) {   // while, no if
            System.out.println(Thread.currentThread().getName()
                    + " espera (hay " + quantity + ", necesita " + amount + ")");
            wait(); // libera el lock y se duerme
        }
        quantity -= amount;
        System.out.println(Thread.currentThread().getName()
                + " resta " + amount + " -> total: " + quantity);
    }

    public synchronized int getQuantity() {
        return quantity;
    }
}