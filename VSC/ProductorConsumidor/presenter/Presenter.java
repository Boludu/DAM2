package presenter;

import model.Config;
import model.IModel;
import model.Light;
import model.Model;
import view.IView;

public class Presenter implements IPresenter {
    private final IView view;
    private volatile IModel model;

    public Presenter(IView view) {
        this.view = view;
        view.setPresenter(this);
    }

    @Override
    public void onStart() {
        Config cfg = view.getConfig();
        if (cfg.controlStock && cfg.limitMin >= cfg.limitMax) {
            view.showError("El límit mínim ha de ser menor que el màxim.");
            return;
        }
        IModel m = new Model(this);
        m.configure(cfg);
        model = m;

        view.clearLog();
        view.showData(new int[cfg.nTipusRecurs], 0, 0);
        view.setRunning(true);

        if (cfg.sincronitzacio) {
            view.startSemaphore(cfg.tempsRoig, cfg.tempsVerd);
        } else {
            view.stopSemaphore();
            view.setLight(null); // semáforo apagado
        }
        m.start();
    }

    @Override
    public void onStop() {
        IModel m = model;
        if (m != null) m.stop();
    }

    @Override
    public void onLightChanged(Light light) {
        IModel m = model;
        if (m != null) m.setLight(light);
        view.setLight(light);
    }

    @Override
    public void onStockChanged(int[] stock, int produced, int consumed, String event) {
        view.showData(stock, produced, consumed);
        view.appendLog(event);
    }

    @Override
    public void onFinished() {
        view.stopSemaphore(); // join() del hilo del semáforo
        view.setLight(null);
        view.appendLog("--- Simulació acabada ---");
        view.setRunning(false);
    }
}
