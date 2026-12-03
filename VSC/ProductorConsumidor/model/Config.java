package model;

/** Todas las variables del ejercicio (las rellena el control panel de la vista). */
public class Config {
    public static final String[] RECURSOS = {
        "Hamburguesa", "Espaguetis", "Tacos", "Pizza", "Paella", "Sushi", "Croquetas", "Ensalada"
    };

    public enum ModeStock { SLEEP, WAIT_NOTIFY }

    /** ESPECIFIC: cada hilo trabaja siempre con un tipo de plato. ALEATORI: elige un plato al azar cada vez. */
    public enum TipusActor { ESPECIFIC, ALEATORI }

    public int nProductors = 3;
    public int nConsumidors = 3;
    public int nTipusRecurs = 3;

    public int tempsProductor = 500;   // ms entre producciones
    public int tempsConsumidor = 700;  // ms entre consumos

    public int recursosAProduir = 10;  // por cada productor
    public int recursosAConsumir = 10; // por cada consumidor

    public boolean controlStock = true;
    public ModeStock modeStock = ModeStock.WAIT_NOTIFY;
    public int limitMin = 0;
    public int limitMax = 5;

    public boolean sincronitzacio = true; // synchronized + semáforo

    public TipusActor tipusProductor = TipusActor.ESPECIFIC;
    public TipusActor tipusConsumidor = TipusActor.ESPECIFIC;

    public int tempsRoig = 3000;  // ms semáforo en rojo
    public int tempsVerd = 3000;  // ms semáforo en verde
}
