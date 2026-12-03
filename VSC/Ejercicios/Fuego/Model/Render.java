package Model;
import java.awt.Color;

public class Render {

    public int[] render(Fire fire, Palette palette) {
        int width = fire.getWidth();
        int height = fire.getHeight();
        int[] pixels = new int[width * height];

        for (int y = 0; y < height-1; y++) {
            for (int x = 0; x < width; x++) {
                int temperature = fire.getTemperature(x, y);
                Color color = palette.getColor(temperature);
                pixels[y * width + x] = color.getRGB();
            }
        }
        return pixels;
    }
}
