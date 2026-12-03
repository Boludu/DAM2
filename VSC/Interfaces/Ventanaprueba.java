import java.awt.Canvas;
import java.awt.Color;
import java.awt.GridBagConstraints;
import java.awt.GridBagLayout;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JPanel;

public class Ventanaprueba {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Pantalla Simple");
        JPanel panel = new JPanel(new GridBagLayout());
        GridBagConstraints gbc = new GridBagConstraints();
        Canvas canvas = new Canvas();
        JButton button = new JButton();
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setSize(800,600);

        canvas.setSize(800, 500);
        canvas.setBackground(Color.red);
        gbc.fill = GridBagConstraints.BOTH;
        gbc.gridx = 0; //columna a la que insertar
        gbc.gridy = 0; //fila a la que insertar
        panel.add(canvas, gbc);

        button.setText("Boton inútil");
        gbc.gridx = 0;
        gbc.gridy = 1;
        panel.add(button, gbc);

        frame.add(panel); //El panel con el Canvas y el JButton se añade al JFrame

        frame.setLocationRelativeTo(null);
        frame.setVisible(true);
    }
}