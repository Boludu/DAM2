package View;

import javax.swing.*;
import java.awt.*;
import java.awt.image.BufferedImage;

public class View extends JFrame implements IView, Runnable {

    private DrawPanel panel = new DrawPanel();
    private volatile boolean running = true;

    public View() {
        super("Fuego");
        setLayout(new GridBagLayout());

        GridBagConstraints gbc = new GridBagConstraints();
        gbc.gridx = 0;
        gbc.gridy = 0;
        gbc.weightx = 1;
        gbc.weighty = 1;
        gbc.fill = GridBagConstraints.BOTH;
        add(panel, gbc);

        setSize(640, 400);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);

        new Thread(this).start();
    }

    @Override
    public void showFrame(int[] pixels, int width, int height) {
        BufferedImage img = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
        img.setRGB(0, 0, width, height, pixels, 0, width);
        panel.setImage(img);
    }

    @Override
    public void run() {
        while (running) {
            panel.repaint();
            try {
                Thread.sleep(30);
            } catch (InterruptedException e) {
                running = false;
            }
        }
    }

    private class DrawPanel extends JPanel {
        private volatile BufferedImage image;

        void setImage(BufferedImage image) {
            this.image = image;
        }

        @Override
        protected void paintComponent(Graphics g) {
            super.paintComponent(g);
            if (image != null) {
                g.drawImage(image, 0, 0, getWidth(), getHeight(), null);
            }
        }
    }
}
