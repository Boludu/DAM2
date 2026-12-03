import javax.swing.SwingUtilities;

import presenter.Presenter;
import view.View;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            View view = new View();
            new Presenter(view);
            view.setVisible(true);
        });
    }
}
