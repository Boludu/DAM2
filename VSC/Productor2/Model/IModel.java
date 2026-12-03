package Model;

/**
 * Contrato del MODELO. Es lo único que el Presenter conoce del modelo.
 */
public interface IModel {

    /** "Añadir al recurso": crea un hilo Productor nuevo. Si el recurso está lleno, espera en cola. */
    void addTo();

    /** "Quitar del recurso": crea un hilo Consumidor nuevo. Si no hay suficiente, espera en cola. */
    void removeFrom();

    void applySettings(int producers, int consumers, int resourceTypes,
                       int minProduceTime, int maxProduceTime, int minConsumeTime, int maxConsumeTime,
                       boolean unlimitedProduced, int minProduced, int maxProduced,
                       boolean unlimitedConsumed, int minConsumed, int maxConsumed,
                       boolean stockControl, String stockMode, int minStock, int maxStock,
                       boolean synchronizedOperations, String consumptionMode, String productionMode);

    /** Registra quién será avisado de los cambios del modelo. */
    void setListener(Listener listener);

    /**
     * Cómo avisa el modelo de lo que ocurre (hacia el Presenter).
     * Se llama desde los hilos del modelo, así que las implementaciones deben ser rápidas.
     */
    interface Listener {
        void onStateChanged(int quantity, int maxQuantity,
                            int activeProducers, int waitingProducers,
                            int activeConsumers, int waitingConsumers);

        void onLog(String message);
    }
}
