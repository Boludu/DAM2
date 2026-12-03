/**
 * Contrato de la VISTA. Es lo único que el Presenter conoce de la vista.
 * Todos los métodos pueden llamarse desde cualquier hilo.
 */
public interface IView {
    void setPresenter(IPresentador presenter);

    void setVisible(boolean visible);

    /** Cantidad actual del recurso sobre su máximo. */
    void showResource(int quantity, int maxQuantity);

    /** Productores vivos (creados y sin terminar) y cuántos de ellos están en cola. */
    void showProducers(int active, int waiting);

    /** Consumidores vivos (creados y sin terminar) y cuántos de ellos están en cola. */
    void showConsumers(int active, int waiting);

    void appendLog(String message);
}
