import Model.IModel;

/**
 * Presenter: conecta Vista y Modelo usando solo sus interfaces.
 *
 *   Vista --(IPresentador)--> Presenter --(IModel)--> Modelo
 *   Vista <--(IView)--------- Presenter <--(IModel.Listener)-- Modelo
 */
public class MyPresenter implements IPresentador, IModel.Listener {

    private final IView view;
    private final IModel model;

    public MyPresenter(IView view, IModel model) {
        this.view = view;
        this.model = model;
        this.view.setPresenter(this);
        this.model.setListener(this);
    }

    // ---- Eventos de la vista ----

    @Override
    public void onAddProducerClicked() {
        model.addTo();
    }

    @Override
    public void onAddConsumerClicked() {
        model.removeFrom();
    }

    @Override
    public void onApplySettings(int producers, int consumers, int resourceTypes,
                                int minProduceTime, int maxProduceTime, int minConsumeTime, int maxConsumeTime,
                                boolean unlimitedProduced, int minProduced, int maxProduced,
                                boolean unlimitedConsumed, int minConsumed, int maxConsumed,
                                boolean stockControl, String stockMode, int minStock, int maxStock,
                                boolean synchronizedOperations, String consumptionMode, String productionMode) {
        model.applySettings(producers, consumers, resourceTypes, minProduceTime, maxProduceTime,
                minConsumeTime, maxConsumeTime, unlimitedProduced, minProduced, maxProduced,
                unlimitedConsumed, minConsumed, maxConsumed, stockControl, stockMode, minStock,
                maxStock, synchronizedOperations, consumptionMode, productionMode);
    }

    // ---- Eventos del modelo (llegan desde hilos de fondo; la vista se encarga del hilo de Swing) ----

    @Override
    public void onStateChanged(int quantity, int maxQuantity,
                               int activeProducers, int waitingProducers,
                               int activeConsumers, int waitingConsumers) {
        view.showResource(quantity, maxQuantity);
        view.showProducers(activeProducers, waitingProducers);
        view.showConsumers(activeConsumers, waitingConsumers);
    }

    @Override
    public void onLog(String message) {
        view.appendLog(message);
    }
}
