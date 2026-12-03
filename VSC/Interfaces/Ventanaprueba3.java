import java.awt.Canvas;
import java.awt.Container;
import java.awt.GridBagLayout;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JPanel;
import java.awt.GridBagConstraints;
import java.awt.Insets;
import java.awt.Color;

public class Ventanaprueba3 {
    public Ventanaprueba3() {
        JFrame frame = new JFrame("Pantalla Simple");
        Container p = frame.getContentPane();
        p.setLayout(new GridBagLayout());

        JPanel cp = new JPanel();
        Canvas c = new Canvas();
        GridBagConstraints BC = new GridBagConstraints();
        BC.fill = GridBagConstraints.BOTH;

        BC.gridx = 0;
        BC.weightx = 1.0;
        BC.weighty = 1.0;
        p.add(cp, BC);

        BC.insets = new Insets(5, 5, 5, 5);
        BC.anchor = GridBagConstraints.SOUTH;
        cp.add(new JButton("Botón 1"), BC);

        BC.gridx = 1;
        BC.weightx = 3.0;
        BC.weighty = 1.0;
        p.add(c, BC);



        cp.setBackground(Color.RED);
        c.setBackground(Color.GREEN);

        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.pack();
        frame.setVisible(true);
    }

    public static void main(String[] args) {
        new Ventanaprueba3();
    }
}
