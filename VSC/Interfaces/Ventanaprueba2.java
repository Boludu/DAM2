import java.awt.Canvas;
import java.awt.Container;
import java.awt.GridBagLayout;
import javax.swing.JFrame;
import javax.swing.JPanel;
import java.awt.GridBagConstraints;
import java.awt.Insets;
import java.awt.Color;

public class Ventanaprueba2 {
    public Ventanaprueba2() {
        JFrame frame = new JFrame("Pantalla Simple");
        Container p = frame.getContentPane();
        p.setLayout(new GridBagLayout());

        JPanel cp = new JPanel();
        JPanel dp = new JPanel();
        Canvas c = new Canvas();
        GridBagConstraints BC = new GridBagConstraints();

        BC.fill = GridBagConstraints.BOTH;
        BC.insets = new Insets(2, 2, 2, 2); // separación entre componentes

        BC.gridx = 0;
        BC.gridy = 0;
        BC.weightx = 1.0;
        BC.weighty = 1.0;
        p.add(cp, BC);

        BC.gridx = 0;
        BC.gridy = 1;
        p.add(dp, BC);

        BC.gridx = 1;
        BC.gridy = 0;
        BC.gridheight = 2; // ocupa las filas 1 y 2
        p.add(c, BC);

        cp.setBackground(Color.RED);
        dp.setBackground(Color.BLUE);
        c.setBackground(Color.GREEN);



        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.pack();
        frame.setVisible(true);
    }

    public static void main(String[] args) {
        new Ventanaprueba2();
    }

}
