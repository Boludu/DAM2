package Model;
import java.awt.Color;

public class TargetColor {
    private int temperature;
    private Color color;

    public TargetColor(int temperature, Color color) {
        this.temperature = temperature;
        this.color = color;
    }

    public int getTemperature() { return temperature; }
    public Color getColor() { return color; }
    public int getR() { return color.getRed(); }
    public int getG() { return color.getGreen(); }
    public int getB() { return color.getBlue(); }
    public int getA() { return color.getAlpha(); }

}