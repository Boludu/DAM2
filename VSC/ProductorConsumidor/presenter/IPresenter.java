package presenter;

import model.Light;

public interface IPresenter {
    // Vista -> Presenter
    void onStart();
    void onStop();
    void onLightChanged(Light light);   // lo llama el hilo del semáforo

    // Modelo -> Presenter
    void onStockChanged(int[] stock, int produced, int consumed, String event);
    void onFinished();
}
