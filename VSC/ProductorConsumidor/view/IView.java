package view;

import model.Config;
import model.Light;
import presenter.IPresenter;

public interface IView {
    void setPresenter(IPresenter presenter);
    Config getConfig();

    void showData(int[] stock, int produced, int consumed);
    void appendLog(String line);
    void clearLog();
    void showError(String message);
    void setRunning(boolean running);

    void setLight(Light light);               // null = apagado
    void startSemaphore(int redMs, int greenMs);
    void stopSemaphore();
}
