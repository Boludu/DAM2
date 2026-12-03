package view;

import java.awt.*;
import javax.swing.BorderFactory;
import javax.swing.JPanel;

import model.Light;

public class SemaforoPanel extends JPanel {
    private volatile Light light; // null = apagado

    public SemaforoPanel() {
        setPreferredSize(new Dimension(230, 270));
        setBorder(BorderFactory.createTitledBorder("Semàfor"));
    }

    public void setLight(Light l) {
        this.light = l;
        repaint();
    }

    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);
        Graphics2D g2 = (Graphics2D) g;
        g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        Light l = light;
        int d = 60, x = 25, y1 = 50, y2 = 140;

        g2.setColor(Color.DARK_GRAY);
        g2.fillRoundRect(x - 12, y1 - 12, d + 24, 2 * d + 54, 30, 30);

        g2.setColor(l == Light.RED ? Color.RED : new Color(90, 0, 0));
        g2.fillOval(x, y1, d, d);
        g2.setColor(l == Light.GREEN ? Color.GREEN : new Color(0, 70, 0));
        g2.fillOval(x, y2, d, d);

        g2.setColor(Color.BLACK);
        g2.drawString("Produeixen", x + d + 25, y1 + d / 2 + 5);
        g2.drawString("Consumeixen", x + d + 25, y2 + d / 2 + 5);
    }
}
