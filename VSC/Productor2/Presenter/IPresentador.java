/**
 * Contrato del PRESENTER. Es lo único que la vista conoce del presenter:
 * los eventos del usuario.
 */
public interface IPresentador {
    void onAddProducerClicked();

    void onAddConsumerClicked();

    void onApplySettings(int producers, int consumers, int resourceTypes,
                         int minProduceTime, int maxProduceTime, int minConsumeTime, int maxConsumeTime,
                         boolean unlimitedProduced, int minProduced, int maxProduced,
                         boolean unlimitedConsumed, int minConsumed, int maxConsumed,
                         boolean stockControl, String stockMode, int minStock, int maxStock,
                         boolean synchronizedOperations, String consumptionMode, String productionMode);
}
