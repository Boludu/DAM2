package model;

import java.util.Random;

/** Hilo productor: produce 'quantity' platos con una pausa de 'delayMs' entre cada uno. */
public class Producer extends Thread {
    private final IModel model;
    private final int fixedType; // -1 = aleatorio
    private final int nTypes;
    private final int quantity;
    private final int delayMs;
    private final Random random = new Random();

    public Producer(IModel model, String name, int fixedType, int nTypes, int quantity, int delayMs) {
        super(name);
        this.model = model;
        this.fixedType = fixedType;
        this.nTypes = nTypes;
        this.quantity = quantity;
        this.delayMs = delayMs;
        setDaemon(true);
    }

    @Override
    public void run() {
        try {
            for (int i = 0; i < quantity; i++) {
                int type = fixedType >= 0 ? fixedType : random.nextInt(nTypes);
                model.produce(type, getName());
                Thread.sleep(delayMs);
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt(); // stop()
        }
    }
}
