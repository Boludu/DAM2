import javax.swing.SwingUtilities;

import Model.IModel;
import Model.MyModel;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            IView view = new MyView();
            IModel model = new MyModel();
            new MyPresenter(view, model);
            view.setVisible(true);
        });
    }
}
