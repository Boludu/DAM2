import javax.swing.SwingUtilities;
import Model.IModel;
import Model.Model;
import Presenter.Presenter;
import View.View;
import View.IView;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            IModel model = new Model(400, 150);
            IView view = new View();
            Presenter presenter = new Presenter(model, view);
            presenter.start();
        });
    }
}
